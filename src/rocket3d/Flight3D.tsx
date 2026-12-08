import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { Layout } from "../rocket/geometry";
import { activeIds, remainingSpan } from "../rocket/geometry";
import { RocketModel, enginesFor, type Engines3D } from "./RocketModel";
import { makeAtmosphereMaterial, makeFlameMaterial, makeSkyMaterial, makeSmokeMaterial } from "./materials";

export interface Burst { id: string; y: number; r: number }

interface Props {
  layout: Layout;
  step: number;
  alt: number;
  activeId: string | string[] | null;
  dropped: Set<string>;
  bursts: Burst[];
  /** Kalkış dizisinin başladığı an (performance.now, ms); null = rampada bekliyor */
  launchAt: number | null;
}

/** Ateşleme süresi: motorlar yanar, roket tutucu kollarda bekler (s). */
export const IGNITION_S = 2.6;
/** Yükseliş durumu: dünya katmanının roket altında kayma miktarı (m), hızı ve ivmesi */
interface Ascent { h: number; v: number; a: number }

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const damp = (cur: number, target: number, rate: number, dt: number) => cur + (target - cur) * (1 - Math.exp(-rate * dt));

/** Basit tohumlu rastgele / tiny seeded random */
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

/* =========================================================
   Alevler / flames
   ========================================================= */
function Flames({ e, len }: { e: Engines3D; len: number }) {
  const outerMat = useMemo(() => (e.vacuum ? makeFlameMaterial("#eef4ff", "#6d8bff", 1.6) : makeFlameMaterial("#fff1c8", "#ff5a10", 2.4)), [e.vacuum]);
  const coreMat = useMemo(() => (e.vacuum ? makeFlameMaterial("#ffffff", "#b5cdff", 2.6) : makeFlameMaterial("#ffffff", "#ffc870", 3.4)), [e.vacuum]);
  const glowMat = useMemo(() => new THREE.MeshBasicMaterial({ color: new THREE.Color(e.vacuum ? "#cfe0ff" : "#fff0c0").multiplyScalar(4), transparent: true, opacity: 0.9, side: THREE.DoubleSide, toneMapped: false, blending: THREE.AdditiveBlending, depthWrite: false }), [e.vacuum]);
  const groups = useRef<THREE.Group[]>([]);
  const light = useRef<THREE.PointLight>(null);
  const born = useRef(performance.now() / 1000);
  const spread = e.vacuum ? 2.8 : 1.5;

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const fade = clamp((performance.now() / 1000 - born.current) / 0.7);
    for (const m of [outerMat, coreMat]) { m.uniforms.uTime.value = t; m.uniforms.uFade.value = fade; }
    groups.current.forEach((g, i) => g && g.scale.set(1, (0.94 + 0.08 * Math.sin(t * 37 + i * 1.7) + 0.04 * Math.sin(t * 91 + i)) * fade, 1));
    if (light.current) light.current.intensity = (e.vacuum ? 18 : 90) * fade * (0.85 + 0.15 * Math.sin(t * 53));
  });

  return (
    <group>
      {e.nozzles.map((n, i) => (
        <group key={i} position={[n.x, n.y, n.z]} ref={(g) => { if (g) groups.current[i] = g; }}>
          <mesh position={[0, -len / 2, 0]} material={outerMat}>
            <cylinderGeometry args={[n.r * 0.95, n.r * spread, len, 32, 1, true]} />
          </mesh>
          <mesh position={[0, -0.4, 0]} rotation={[-Math.PI / 2, 0, 0]} material={glowMat}>
            <circleGeometry args={[n.r * 1.05, 32]} />
          </mesh>
          <mesh position={[0, -len * 0.18, 0]} material={coreMat}>
            <cylinderGeometry args={[n.r * 0.75, n.r * 0.12, len * 0.36, 24, 1, true]} />
          </mesh>
        </group>
      ))}
      <pointLight ref={light} position={[0, e.exitY - 4, 0]} color={e.vacuum ? "#b9cdff" : "#ffa24a"} decay={1} distance={0} />
    </group>
  );
}

/* =========================================================
   Duman parçacıkları / smoke particles
   ========================================================= */
const N = 1400;
function Smoke({ launch, exhaust, plume, bursts, ascent }: { launch: boolean; exhaust: Engines3D | null; plume: number; bursts: Burst[]; ascent: React.MutableRefObject<Ascent> }) {
  const group = useRef<THREE.Group>(null!);
  const { camera, size } = useThree();
  const mat = useMemo(() => makeSmokeMaterial(), []);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(new Float32Array(N), 1));
    g.setAttribute("aAlpha", new THREE.BufferAttribute(new Float32Array(N), 1));
    g.setAttribute("aColor", new THREE.BufferAttribute(new Float32Array(N * 3).fill(1), 3));
    return g;
  }, []);
  const P = useMemo(() => ({
    vel: new Float32Array(N * 3), age: new Float32Array(N).fill(1e9), life: new Float32Array(N).fill(1),
    s0: new Float32Array(N), s1: new Float32Array(N), a0: new Float32Array(N), drag: new Float32Array(N), next: 0, acc: 0, acc2: 0
  }), []);

  const emit = (x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, s0: number, s1: number, a0: number, shade: number, drag = 0.6) => {
    const i = P.next; P.next = (P.next + 1) % N;
    const pos = geo.attributes.position.array as Float32Array;
    const col = geo.attributes.aColor.array as Float32Array;
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    P.vel[i * 3] = vx; P.vel[i * 3 + 1] = vy; P.vel[i * 3 + 2] = vz;
    P.age[i] = 0; P.life[i] = life; P.s0[i] = s0; P.s1[i] = s1; P.a0[i] = a0; P.drag[i] = drag;
    col[i * 3] = shade; col[i * 3 + 1] = shade * 0.985; col[i * 3 + 2] = shade * 0.96;
  };

  // Ayrılma patlamaları / separation bursts
  const seen = useRef(new Set<string>());
  useEffect(() => {
    bursts.forEach((b) => {
      if (seen.current.has(b.id)) return;
      seen.current.add(b.id);
      for (let k = 0; k < 46; k++) {
        const a = Math.random() * Math.PI * 2, sp = 9 + Math.random() * 14;
        const A = ascent.current;
        emit(Math.cos(a) * b.r, b.y + A.h + (Math.random() - 0.5), Math.sin(a) * b.r, Math.cos(a) * sp, A.v * 0.9 - 2 - Math.random() * 6, Math.sin(a) * sp, 0.9 + Math.random() * 0.7, 0.6, 2.2 + Math.random() * 2, 0.55, 1, 1.6);
      }
    });
  }, [bursts]); // eslint-disable-line react-hooks/exhaustive-deps

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const cam = camera as THREE.PerspectiveCamera;
    mat.uniforms.uScale.value = size.height / (2 * Math.tan((cam.fov * Math.PI) / 360));
    // Parçacıklar dünya koordinatında yaşar / particles live in world space
    const A = ascent.current;
    group.current.position.y = -A.h;

    // Yayım / emission
    // Zemin dumanı: roket rampaya yakınken / ground smoke while the rocket is near the pad
    if (launch && A.h < 170) {
      P.acc += dt * 120 * (1 - A.h / 220);
      while (P.acc > 1) {
        P.acc--;
        const a = Math.random() * Math.PI * 2, sp = 14 + Math.random() * 26;
        emit(Math.cos(a) * 4, -1 + Math.random() * 2, Math.sin(a) * 4, Math.cos(a) * sp, 2 + Math.random() * 7, Math.sin(a) * sp, 4 + Math.random() * 3, 7, 30 + Math.random() * 16, 0.85, 0.93 + Math.random() * 0.07, 0.35);
      }
    }
    // Egzoz izi: rampadan ayrıldıktan sonra / exhaust trail once clear of the pad
    if (exhaust && A.h > 12) {
      P.acc2 += dt * 95;
      while (P.acc2 > 1) {
        P.acc2--;
        const { x, z, y } = exhaust.nozzles[Math.floor(Math.random() * exhaust.nozzles.length)];
        emit(x + (Math.random() - 0.5) * 2, A.h + y - plume * (0.55 + Math.random() * 0.3), z + (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 6, -30 - Math.random() * 30, (Math.random() - 0.5) * 6, 3.2, 5, 26 + Math.random() * 12, 0.5, 0.86 + Math.random() * 0.1, 0.25);
      }
    }

    // Güncelleme / update
    const pos = geo.attributes.position.array as Float32Array;
    const sz = geo.attributes.aSize.array as Float32Array;
    const al = geo.attributes.aAlpha.array as Float32Array;
    for (let i = 0; i < N; i++) {
      const age = (P.age[i] += dt);
      const l = P.life[i];
      if (age >= l) { al[i] = 0; continue; }
      const k = age / l;
      const f = Math.exp(-P.drag[i] * dt);
      P.vel[i * 3] *= f; P.vel[i * 3 + 1] *= f; P.vel[i * 3 + 2] *= f;
      pos[i * 3] += P.vel[i * 3] * dt; pos[i * 3 + 1] += P.vel[i * 3 + 1] * dt; pos[i * 3 + 2] += P.vel[i * 3 + 2] * dt;
      sz[i] = P.s0[i] + (P.s1[i] - P.s0[i]) * Math.sqrt(k);
      al[i] = P.a0[i] * Math.min(1, age / 0.15) * Math.pow(1 - k, 1.3);
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.aSize.needsUpdate = true;
    geo.attributes.aAlpha.needsUpdate = true;
    geo.attributes.aColor.needsUpdate = true;
  });

  return <group ref={group}><points geometry={geo} material={mat} frustumCulled={false} /></group>;
}

/* =========================================================
   Rampa / launch pad
   ========================================================= */
function LaunchSite() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.7, 0]} receiveShadow>
        <circleGeometry args={[9000, 64]} />
        <meshStandardMaterial color="#56704a" roughness={1} />
      </mesh>
      <mesh position={[0, -3.1, 0]}><boxGeometry args={[48, 5, 40]} /><meshStandardMaterial color="#8d9096" roughness={0.9} /></mesh>
      <mesh position={[0, -0.55, 0]}><boxGeometry args={[14, 0.3, 14]} /><meshStandardMaterial color="#2a2c31" roughness={0.9} /></mesh>
    </group>
  );
}

function Clouds() {
  const clusters = useMemo(() => {
    const r = rng(7);
    return Array.from({ length: 22 }, () => {
      const a = r() * Math.PI * 2, d = 220 + r() * 1800;
      return {
        p: [Math.cos(a) * d, 400 + r() * 2600, Math.sin(a) * d] as [number, number, number],
        blobs: Array.from({ length: 7 }, () => ({ o: [(r() - 0.5) * 140, (r() - 0.5) * 18, (r() - 0.5) * 90] as [number, number, number], s: 28 + r() * 42 }))
      };
    });
  }, []);
  return (
    <group>
      {clusters.map((c, i) => (
        <group key={i} position={c.p}>
          {c.blobs.map((b, j) => (
            <mesh key={j} position={b.o} scale={[b.s, b.s * 0.45, b.s]}>
              <sphereGeometry args={[1, 14, 10]} />
              <meshStandardMaterial color="#ffffff" roughness={1} transparent opacity={0.93} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

/* =========================================================
   Gökyüzü, yıldızlar, Dünya, Ay / sky, stars, Earth, Moon
   ========================================================= */
function Sky({ kRef }: { kRef: React.MutableRefObject<number> }) {
  const mat = useMemo(() => makeSkyMaterial(), []);
  const { scene } = useThree();
  const stars = useRef<THREE.PointsMaterial>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const starGeo = useMemo(() => {
    const r = rng(3), n = 5000, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const u = r() * 2 - 1, th = r() * Math.PI * 2, s = Math.sqrt(1 - u * u);
      a[i * 3] = s * Math.cos(th) * 150000; a[i * 3 + 1] = u * 150000; a[i * 3 + 2] = s * Math.sin(th) * 150000;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(a, 3));
    return g;
  }, []);
  const lowTop = useMemo(() => new THREE.Color("#2c6dd2"), []), hiTop = useMemo(() => new THREE.Color("#000004"), []);
  const lowHz = useMemo(() => new THREE.Color("#b9d8f6"), []), hiHz = useMemo(() => new THREE.Color("#060b1c"), []);

  useEffect(() => {
    scene.fog = new THREE.Fog("#b9d8f6", 900, 9000);
    return () => { scene.fog = null; };
  }, [scene]);

  useFrame(() => {
    const k = kRef.current;
    (mat.uniforms.uTop.value as THREE.Color).copy(lowTop).lerp(hiTop, clamp(k * 1.3));
    (mat.uniforms.uHorizon.value as THREE.Color).copy(lowHz).lerp(hiHz, Math.pow(k, 0.8));
    const fog = scene.fog as THREE.Fog;
    fog.color.copy(mat.uniforms.uHorizon.value);
    fog.far = 9000 + k * k * 400000;
    fog.near = 900 + k * 20000;
    if (stars.current) stars.current.opacity = clamp((k - 0.35) / 0.45);
    if (hemi.current) hemi.current.intensity = 0.65 - k * 0.5;
  });

  return (
    <>
      <mesh material={mat} frustumCulled={false} renderOrder={-1}><sphereGeometry args={[200000, 32, 16]} /></mesh>
      <points geometry={starGeo} frustumCulled={false}>
        <pointsMaterial ref={stars} size={1.7} sizeAttenuation={false} color="#ffffff" transparent opacity={0} fog={false} depthWrite={false} />
      </points>
      <hemisphereLight ref={hemi} args={["#cfe3ff", "#3d4a35", 0.65]} />
    </>
  );
}

const R_EARTH = 60000;
function Earth({ mode }: { mode: "hidden" | "orbit" | "far" }) {
  const tex = useTexture("assets/textures/earth.jpg");
  tex.colorSpace = THREE.SRGBColorSpace;
  const g = useRef<THREE.Group>(null!);
  const atm = useMemo(() => makeAtmosphereMaterial(), []);
  const target = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    if (mode === "hidden") target.set(0, -R_EARTH - 90000, 0);
    else if (mode === "orbit") target.set(0, -R_EARTH - 3000, 0);
    else target.set(-R_EARTH * 0.8, -R_EARTH * 1.9, -R_EARTH * 3.2);
    g.current.position.lerp(target, 1 - Math.exp(-dt * 0.9));
    g.current.rotation.y += dt * 0.004;
    g.current.visible = g.current.position.y > -R_EARTH - 85000;
  });
  return (
    <group ref={g} position={[0, -R_EARTH - 90000, 0]} rotation={[0.35, 2.2, 0.1]}>
      <mesh><sphereGeometry args={[R_EARTH, 96, 64]} /><meshStandardMaterial map={tex} roughness={0.85} metalness={0} fog={false} /></mesh>
      <mesh material={atm} scale={1.035}><sphereGeometry args={[R_EARTH, 64, 48]} /></mesh>
    </group>
  );
}

function Moon({ show }: { show: boolean }) {
  const tex = useTexture("assets/textures/moon.jpg");
  tex.colorSpace = THREE.SRGBColorSpace;
  const m = useRef<THREE.Mesh>(null!);
  useFrame((_, dt) => {
    const s = m.current.scale.x;
    const t = show ? 1 : 0.0001;
    m.current.scale.setScalar(s + (t - s) * (1 - Math.exp(-dt * 1.2)));
    m.current.visible = m.current.scale.x > 0.01;
  });
  return (
    <mesh ref={m} position={[42000, 16000, -90000]} scale={0.0001}>
      <sphereGeometry args={[4200, 64, 48]} />
      <meshStandardMaterial map={tex} roughness={1} fog={false} />
    </mesh>
  );
}

/* =========================================================
   Kamera takibi / camera follow
   ========================================================= */
function CameraRig({ lo, hi }: { lo: number; hi: number }) {
  const controls = useThree((s) => s.controls) as OrbitControlsImpl | null;
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const zoom = useRef(1);
  const busy = useRef(false);
  const base = useRef(1);

  useEffect(() => {
    if (!controls) return;
    const start = () => { busy.current = true; };
    const end = () => {
      busy.current = false;
      zoom.current = clamp(camera.position.distanceTo(controls.target) / base.current, 0.25, 4);
    };
    controls.addEventListener("start", start);
    controls.addEventListener("end", end);
    return () => { controls.removeEventListener("start", start); controls.removeEventListener("end", end); };
  }, [controls, camera]);

  useFrame((_, dt) => {
    if (!controls) return;
    const L = hi - lo, center = (lo + hi) / 2;
    const fit = (L * 1.18) / (2 * Math.tan((camera.fov * Math.PI) / 360)) / Math.min(1, camera.aspect * 1.6);
    base.current = Math.max(fit, 30);
    const prev = controls.target.clone();
    controls.target.set(damp(prev.x, 0, 1.5, dt), damp(prev.y, center, 1.5, dt), damp(prev.z, 0, 1.5, dt));
    camera.position.add(controls.target.clone().sub(prev));
    if (!busy.current) {
      const off = camera.position.clone().sub(controls.target);
      const len = damp(off.length(), base.current * zoom.current, 1.3, dt);
      camera.position.copy(controls.target).add(off.setLength(len));
    }
  });
  return null;
}

/* =========================================================
   Dünya grubu: yükseldikçe aşağı kayar / world group sinks as we climb
   ========================================================= */
/* Yükseliş modeli: kalkışta gerçek zamanlı kinematik, sonra ivme ve sarsıntı sınırlı yay.
   Ascent model: real-time kinematics at liftoff, then a jerk-limited spring between steps. */
function AscentDriver({ ascent, step, alt, launchAt }: { ascent: React.MutableRefObject<Ascent>; step: number; alt: number; launchAt: number | null }) {
  const lastStep = useRef(step);
  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const A = ascent.current;
    if (step === 0) {
      lastStep.current = 0;
      const t = launchAt == null ? -1 : (performance.now() - launchAt) / 1000 - IGNITION_S;
      if (t <= 0) { A.h = 0; A.v = 0; A.a = 0; return; }
      // İtki/ağırlık ≈ 1,2 → ~2 m/s²; yakıt azaldıkça ivme artar / accel grows as propellant burns
      A.a = 2.0 + 0.12 * t;
      A.v = 2.0 * t + 0.06 * t * t;
      A.h = t * t + 0.02 * t * t * t;
      return;
    }
    const target = Math.min(alt * 100, 60000);
    if (step < lastStep.current || target < A.h - 1) {
      // Geri gidiş: hızla yerine otur / stepping back: settle quickly
      A.h = damp(A.h, target, 5, dt); A.v = 0; A.a = 0;
      lastStep.current = step;
      return;
    }
    lastStep.current = step;
    const dist = target - A.h;
    // Yay hedefe yaklaştırır; sarsıntı sınırı ivmenin ani sıçramasını önler
    // the spring pulls toward the target; the jerk limit keeps acceleration from jumping
    const w = 1.25;
    const want = w * w * dist - 2 * w * A.v;
    const jerk = Math.max(160, Math.abs(dist) * 0.6);
    A.a += clamp(want - A.a, -jerk * dt, jerk * dt);
    A.v = Math.max(0, A.v + A.a * dt);
    A.h = Math.min(target, A.h + A.v * dt);
    if (A.h >= target) { A.v *= 0.5; A.a = Math.min(A.a, 0); }
  });
  return null;
}

function World({ alt, kRef, ascent }: { alt: number; kRef: React.MutableRefObject<number>; ascent: React.MutableRefObject<Ascent> }) {
  const g = useRef<THREE.Group>(null!);
  useFrame((_, dt) => {
    const h = ascent.current.h;
    g.current.position.y = -h;
    g.current.visible = h < 3600; // zemin ve bulutlar geride kaldı / ground and clouds left behind
    kRef.current = damp(kRef.current, clamp(Math.max(alt / 110, h / 11000)), 0.8, dt);
  });
  return (
    <group ref={g}>
      <LaunchSite />
      <Clouds />
    </group>
  );
}

/* =========================================================
   Sahne / scene
   ========================================================= */
function Scene({ layout, step, alt, activeId, dropped, bursts, launchAt }: Props) {
  const kRef = useRef(clamp(alt / 110));
  const ascent = useRef<Ascent>({ h: step === 0 ? 0 : Math.min(alt * 100, 60000), v: 0, a: 0 });
  const firing = step > 0 || launchAt != null;
  const since = () => (launchAt == null ? -1 : (performance.now() - launchAt) / 1000);
  const e = firing ? enginesFor(layout, activeId) : null;
  const plume = e ? (e.vacuum ? 13 : 30) : 0;
  const span = remainingSpan(layout, dropped);
  const lo = Math.min(span.lo, e ? e.exitY - plume * 0.5 : span.lo);
  const shake = useRef<THREE.Group>(null!);
  const firstStage = activeIds(activeId).includes(layout.stages[0].id) && firing;

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    // Ateşlemede titreşim artar, kalkıştan sonra sürer / vibration builds during ignition
    const a = firstStage ? 0.05 * clamp(since() < 0 ? 1 : since() / IGNITION_S) : 0;
    shake.current.position.set(Math.sin(t * 71) * a, Math.sin(t * 53) * a * 0.5, Math.cos(t * 67) * a);
  });

  const earthMode = alt >= 2000 ? "far" : alt >= 150 ? "orbit" : "hidden";

  return (
    <>
      <Sky kRef={kRef} />
      <directionalLight position={[600, 380, 260]} intensity={3.4} color="#fff3e0" />
      <directionalLight position={[-400, 120, -300]} intensity={0.6} color="#8fb4ff" />
      <ambientLight intensity={0.15} />
      <AscentDriver ascent={ascent} step={step} alt={alt} launchAt={launchAt} />
      <World alt={alt} kRef={kRef} ascent={ascent} />
      <Suspense fallback={null}>
        <Earth mode={earthMode} />
        <Moon show={alt >= 2000} />
      </Suspense>
      <group ref={shake}>
        <RocketModel layout={layout} dropped={dropped} />
        {e && <Flames key={`${activeIds(activeId).join("+")}-${launchAt ?? 0}`} e={e} len={plume} />}
      </group>
      <Smoke launch={!!e && !e.vacuum && step <= 1} exhaust={e && !e.vacuum && alt < 70 ? e : null} plume={plume} bursts={bursts} ascent={ascent} />
      <CameraRig lo={lo} hi={span.hi} />
      <OrbitControls makeDefault enablePan={false} enableDamping dampingFactor={0.08} autoRotate autoRotateSpeed={0.35} minDistance={8} maxDistance={1200}
        minPolarAngle={0.15} maxPolarAngle={Math.PI - 0.15} target={[0, 55, 0]} />
      <EffectComposer multisampling={4}>
        <Bloom mipmapBlur intensity={1.1} luminanceThreshold={0.85} luminanceSmoothing={0.2} radius={0.75} />
        <Vignette offset={0.25} darkness={0.55} />
      </EffectComposer>
    </>
  );
}

export default function Flight3D(props: Props) {
  return (
    <Canvas
      className="fl-canvas"
      dpr={[1, 1.75]}
      camera={{ position: [95, 80, 215], fov: 35, near: 0.5, far: 600000 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <Scene {...props} />
    </Canvas>
  );
}
