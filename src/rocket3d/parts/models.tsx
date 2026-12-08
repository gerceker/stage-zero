import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Bell, OnRing, RcsQuad, Rod, damp, mats, polar, useFade } from "./kit";
import { MODELS2 } from "./models2";

/* Apollo / Saturn V parça modelleri. Tüm ölçüler metre; kaynak: NASA basın kitleri ve el kitapları.
   Apollo / Saturn V component models. All sizes in metres. */

const deg = (d: number) => (d * Math.PI) / 180;

/* =========================================================
   Komuta Modülü / Command Module   (ısı kalkanı tabanı y≈0)
   ========================================================= */
const CM_R = 1.955, CM_TOP = 0.42, CM_Y0 = 0.3, CM_H = 2.9;
const cmR = (y: number) => CM_R - ((y - CM_Y0) / CM_H) * (CM_R - CM_TOP);
const CM_TILT = Math.atan((CM_R - CM_TOP) / CM_H);

export function CMModel({ action = false, bare = false }: { action?: boolean; bare?: boolean }) {
  const M = mats();
  const hull = useFade(M.mylar, action);
  const capR = 4.5, capTheta = Math.asin(1.95 / capR);
  const dots = useMemo(() => Array.from({ length: 40 }, (_, i) => ({ a: deg(-48 + (i % 10) * 10.5), y: 1.82 + Math.floor(i / 10) * 0.12, amber: i % 7 === 0 })), []);
  return (
    <group>
      {/* Isı kalkanı / heat shield */}
      <mesh position={[0, 0.15, 0]} material={M.heat}><cylinderGeometry args={[CM_R, 1.95, 0.3, 64]} /></mesh>
      <mesh position={[0, capR - 0.25, 0]} material={M.heat}><sphereGeometry args={[capR, 64, 12, 0, Math.PI * 2, Math.PI - capTheta, capTheta]} /></mesh>
      {/* Gövde / conical body */}
      <mesh position={[0, CM_Y0 + CM_H / 2, 0]} material={hull}><cylinderGeometry args={[CM_TOP, CM_R, CM_H, 72, 1, true]} /></mesh>
      <mesh position={[0, CM_Y0 + CM_H + 0.17, 0]} material={M.alu}><cylinderGeometry args={[0.42, 0.42, 0.35, 32]} /></mesh>
      {!bare && (
        <group position={[0, CM_Y0 + CM_H + 0.35, 0]}>
          <mesh position={[0, 0.25, 0]} material={M.dark}><cylinderGeometry args={[0.06, 0.09, 0.5, 12]} /></mesh>
          <mesh position={[0, 0.55, 0]} material={M.alu}><coneGeometry args={[0.07, 0.14, 12]} /></mesh>
          {[0, 1, 2].map((k) => (
            <Rod key={k} a={[0, 0.05, 0]} b={polar(deg(k * 120), 0.32, 0.32)} r={0.02} material={M.dark} />
          ))}
        </group>
      )}
      {/* Pencereler / windows */}
      {[-0.42, 0.42].map((a) => (
        <OnRing key={a} a={a} r={cmR(2.55) + 0.01} y={2.55} tilt={CM_TILT}>
          <mesh material={M.glass}><boxGeometry args={[0.26, 0.3, 0.02]} /></mesh>
        </OnRing>
      ))}
      {[-1.12, 1.12].map((a) => (
        <OnRing key={a} a={a} r={cmR(1.6) + 0.01} y={1.6} tilt={CM_TILT}>
          <mesh material={M.glass}><boxGeometry args={[0.32, 0.32, 0.02]} /></mesh>
        </OnRing>
      ))}
      {/* Yan kapak / side hatch */}
      <OnRing a={0} r={cmR(1.45) + 0.012} y={1.45} tilt={CM_TILT}>
        <mesh material={M.alu}><boxGeometry args={[0.78, 0.82, 0.025]} /></mesh>
        <mesh position={[0, 0.12, 0.02]} material={M.glass}><boxGeometry args={[0.2, 0.2, 0.02]} /></mesh>
      </OnRing>
      {/* RCS çıkışları / RCS ports */}
      {[deg(100), deg(-100), deg(170), deg(-170)].map((a) => (
        <OnRing key={a} a={a} r={cmR(2.3) + 0.01} y={2.3} tilt={CM_TILT}>
          <mesh material={M.dark}><cylinderGeometry args={[0.07, 0.07, 0.03, 12]} /></mesh>
        </OnRing>
      ))}

      {/* İç mekân / interior */}
      <mesh position={[0, 0.33, 0]} material={M.panel}><cylinderGeometry args={[1.78, 1.78, 0.04, 48]} /></mesh>
      {[-0.68, 0, 0.68].map((x) => (
        <group key={x} position={[x, 0.95, -0.15]}>
          <mesh rotation={[-1.45, 0, 0]} material={M.couch}><boxGeometry args={[0.52, 0.9, 0.08]} /></mesh>
          <mesh position={[0, 0.2, 0.62]} rotation={[-0.55, 0, 0]} material={M.couch}><boxGeometry args={[0.48, 0.5, 0.07]} /></mesh>
          <mesh position={[0, 0.08, -0.56]} rotation={[0.3, 0, 0]} material={M.couch}><boxGeometry args={[0.4, 0.28, 0.07]} /></mesh>
          <Rod a={[0, -0.05, 0]} b={[0, -0.6, 0]} r={0.03} material={M.dark} />
        </group>
      ))}
      <mesh position={[0, 2.0, 0]} material={M.panel}>
        <cylinderGeometry args={[0.78, 0.98, 0.55, 40, 1, true, deg(-55), deg(110)]} />
      </mesh>
      {dots.map((d, i) => (
        <mesh key={i} position={polar(d.a, 0.94 - (d.y - 1.82) * 0.35, d.y)} material={d.amber ? M.ledAmber : M.led}>
          <boxGeometry args={[0.035, 0.035, 0.035]} />
        </mesh>
      ))}
    </group>
  );
}

/* =========================================================
   Servis Modülü / Service Module   (gövde y 0..4, motor aşağıda)
   ========================================================= */
const SM_R = 1.955;
export function SMModel({ action = false, stowed = false }: { action?: boolean; stowed?: boolean }) {
  const M = mats();
  const skin = useFade(M.smSkin, action, 0.1);
  const rad = useFade(M.radiator, action, 0.08);
  const top = useFade(M.alu, action, 0.1);
  const tanks = [30, 100, 170, 240];
  return (
    <group>
      <mesh position={[0, 2, 0]} material={skin}><cylinderGeometry args={[SM_R, SM_R, 4, 72, 1, true]} /></mesh>
      <mesh position={[0, 4, 0]} material={top}><cylinderGeometry args={[SM_R, SM_R, 0.06, 72]} /></mesh>
      <mesh position={[0, 0.03, 0]} material={M.dark}><cylinderGeometry args={[SM_R, SM_R * 0.98, 0.08, 72]} /></mesh>
      {[deg(15), deg(195)].map((a) => (
        <mesh key={a} position={[0, 2.2, 0]} material={rad}><cylinderGeometry args={[SM_R + 0.012, SM_R + 0.012, 2.6, 24, 1, true, a, deg(70)]} /></mesh>
      ))}
      {/* SPS motoru / SPS engine */}
      <mesh position={[0, -0.12, 0]} material={M.dark}><cylinderGeometry args={[0.55, 0.42, 0.3, 24]} /></mesh>
      <Bell exitR={1.25} len={2.75} throat={0.32} material={M.nozzle} position={[0, -0.25, 0]} />
      {/* RCS dörtlüleri / RCS quads */}
      {[0, 90, 180, 270].map((d) => (
        <OnRing key={d} a={deg(d + 90)} r={SM_R + 0.15} y={3.3}><RcsQuad /></OnRing>
      ))}
      {/* Yüksek kazançlı anten / high-gain antenna */}
      {!stowed && (
        <group>
          <Rod a={[-SM_R, 0.2, 0]} b={[-2.85, -0.55, 0]} r={0.05} material={M.alu} />
          <group position={[-3.0, -0.8, 0]} rotation={[0, 0, deg(-25)]}>
            <mesh material={M.dark}><boxGeometry args={[0.25, 0.25, 0.25]} /></mesh>
            {[[-0.38, -0.38], [0.38, -0.38], [-0.38, 0.38], [0.38, 0.38]].map(([y, z], i) => (
              <mesh key={i} position={[-0.15, y, z]} rotation={[0, 0, Math.PI / 2]} material={M.alu}>
                <sphereGeometry args={[0.5, 24, 6, 0, Math.PI * 2, 0, 0.75]} />
              </mesh>
            ))}
          </group>
        </group>
      )}
      {/* İç düzen / interior: 6 bölme / six sectors */}
      {[0, 60, 120, 180, 240, 300].map((d) => (
        <mesh key={d} position={polar(deg(d), SM_R / 2, 2)} rotation={[0, deg(d), 0]} material={M.alu}>
          <boxGeometry args={[0.02, 3.9, SM_R - 0.05]} />
        </mesh>
      ))}
      <mesh position={[0, 3.1, 0]} material={M.tank}><sphereGeometry args={[0.45, 32, 20]} /></mesh>
      <mesh position={[0, 1.9, 0]} material={M.tank}><sphereGeometry args={[0.45, 32, 20]} /></mesh>
      {tanks.map((d, i) => (
        <mesh key={d} position={polar(deg(d), 1.2, 1.95)} material={i % 2 ? M.tankWarm : M.tank}>
          <capsuleGeometry args={[0.5, 2.5, 8, 24]} />
        </mesh>
      ))}
      {[0, 1, 2].map((k) => (
        <mesh key={k} position={polar(deg(292 + k * 16), 1.35, 3.35)} rotation={[0, deg(292 + k * 16), 0]} material={M.cryo}>
          <boxGeometry args={[0.36, 0.85, 0.36]} />
        </mesh>
      ))}
      {[2.05, 1.35].map((y) => <mesh key={y} position={polar(deg(320), 1.25, y)} material={M.o2}><sphereGeometry args={[0.33, 24, 16]} /></mesh>)}
      {[2.2, 1.45].map((y) => <mesh key={y} position={polar(deg(280), 1.3, y)} material={M.cryo}><sphereGeometry args={[0.35, 24, 16]} /></mesh>)}
    </group>
  );
}

/* =========================================================
   Ay Modülü / Lunar Module   (ayak tabanları y≈0)
   ========================================================= */
function Leg({ a, deploy, ladder, probe }: { a: number; deploy: number; ladder?: boolean; probe?: boolean }) {
  const M = mats();
  const R = 2.5 + (4.0 - 2.5) * deploy;
  const fy = 1.35 + (0.1 - 1.35) * deploy;
  const foot = polar(a, R, fy + 0.12);
  const top = polar(a, 1.95, 2.55);
  const t = [Math.cos(a), 0, -Math.sin(a)];
  const mid = [top[0] + (foot[0] - top[0]) * 0.62, top[1] + (foot[1] - top[1]) * 0.62, top[2] + (foot[2] - top[2]) * 0.62] as THREE.Vector3Tuple;
  const base = polar(a, 1.95, 1.12);
  return (
    <group>
      <Rod a={top} b={foot} r={0.085} material={M.gold} />
      {[-0.75, 0.75].map((o) => (
        <Rod key={o} a={[base[0] + t[0] * o, base[1], base[2] + t[2] * o]} b={mid} r={0.04} material={M.gold} />
      ))}
      <mesh position={[foot[0], fy + 0.06, foot[2]]} material={M.gold}><cylinderGeometry args={[0.46, 0.4, 0.12, 24]} /></mesh>
      {probe && deploy > 0.9 && <Rod a={[foot[0], fy, foot[2]]} b={polar(a, R + 0.45, fy - 1.55)} r={0.015} material={M.dark} />}
      {ladder && (
        <group>
          {[-0.24, 0.24].map((o) => (
            <Rod key={o} a={[top[0] + t[0] * o, top[1] + 0.15, top[2] + t[2] * o]} b={[foot[0] + t[0] * o, foot[1] + 0.9, foot[2] + t[2] * o]} r={0.025} material={M.alu} />
          ))}
          {Array.from({ length: 9 }, (_, i) => {
            const k = 0.1 + (i / 8) * 0.8;
            const p = [top[0] + (foot[0] - top[0]) * k * 0.85, top[1] + 0.15 + (foot[1] + 0.75 - top[1] - 0.15) * k, top[2] + (foot[2] - top[2]) * k * 0.85];
            return <Rod key={i} a={[p[0] - t[0] * 0.24, p[1], p[2] - t[2] * 0.24]} b={[p[0] + t[0] * 0.24, p[1], p[2] + t[2] * 0.24]} r={0.02} material={M.alu} />;
          })}
        </group>
      )}
    </group>
  );
}

function AscentFlame({ on }: { on: boolean }) {
  const g = useRef<THREE.Group>(null!);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffd9a0").multiplyScalar(3), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), []);
  useFrame(({ clock }, dt) => {
    mat.opacity = damp(mat.opacity, on ? 0.75 : 0, 6, dt);
    g.current.scale.y = 1 + 0.12 * Math.sin(clock.elapsedTime * 47);
    g.current.visible = mat.opacity > 0.01;
  });
  return (
    <group ref={g} position={[0, 2.25, 0]}>
      <mesh position={[0, -0.9, 0]} rotation={[Math.PI, 0, 0]} material={mat}><coneGeometry args={[0.45, 1.8, 24, 1, true]} /></mesh>
    </group>
  );
}

export function LMModel({ action = false, folded = false }: { action?: boolean; folded?: boolean }) {
  const M = mats();
  const asc = useRef<THREE.Group>(null!);
  const lift = useRef(0);
  useFrame((_, dt) => {
    // Ay'dan kalkış: önce yavaş, sonra hızlanarak / liftoff: slow at first, then faster
    const target = action ? 3.4 : 0;
    const rate = action ? 0.5 + lift.current * 0.25 : 3;
    lift.current = damp(lift.current, target, rate, dt);
    asc.current.position.y = lift.current;
  });
  const deploy = folded ? 0 : 1;
  return (
    <group>
      {/* İniş aşaması / descent stage */}
      <mesh position={[0, 1.85, 0]} rotation={[0, Math.PI / 8, 0]} material={M.gold}><cylinderGeometry args={[2.1, 2.1, 1.6, 8]} /></mesh>
      {[45, 135, 225, 315].map((d) => (
        <OnRing key={d} a={deg(d)} r={1.98} y={1.85}><mesh material={M.lmDark}><boxGeometry args={[1.3, 1.45, 0.12]} /></mesh></OnRing>
      ))}
      <mesh position={[0, 2.66, 0]} material={M.lmDark}><cylinderGeometry args={[1.7, 1.9, 0.06, 8]} /></mesh>
      <mesh position={[0, 1.08, 0]} material={M.dark}><cylinderGeometry args={[1.0, 1.0, 0.06, 32]} /></mesh>
      <Bell exitR={0.75} len={0.85} throat={0.28} material={M.nozzleDark} position={[0, 1.1, 0]} />
      {[0, 90, 180, 270].map((d) => <Leg key={d} a={deg(d)} deploy={deploy} ladder={d === 0} probe={d !== 0} />)}
      {/* Sahanlık / porch */}
      <mesh position={[0, 2.72, 2.35]} material={M.alu}><boxGeometry args={[1.0, 0.05, 0.8]} /></mesh>

      {/* Kalkış aşaması / ascent stage */}
      <group ref={asc} name="lm-ascent">
        <AscentFlame on={action} />
        <Bell exitR={0.38} len={0.45} throat={0.14} material={M.nozzleDark} position={[0, 2.7, 0]} />
        <mesh position={[0, 3.35, -0.1]} material={M.lmGrey}><boxGeometry args={[3.2, 1.2, 1.9]} /></mesh>
        <mesh position={[0, 4.15, 0.35]} rotation={[Math.PI / 2, 0, 0]} material={M.lmGrey}><cylinderGeometry args={[1.17, 1.17, 1.9, 40]} /></mesh>
        <mesh position={[0, 3.95, 1.35]} material={M.lmGrey}><boxGeometry args={[2.3, 1.9, 0.5]} /></mesh>
        <mesh position={[0, 4.05, 1.62]} rotation={[-0.12, 0, 0]} material={M.lmDark}><boxGeometry args={[1.9, 1.3, 0.06]} /></mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.52, 4.55, 1.66]} rotation={[-0.2, s * -0.3, 0]} material={M.glass}>
            <shapeGeometry args={[(() => { const sh = new THREE.Shape(); sh.moveTo(-0.3 * s, -0.28); sh.lineTo(0.3 * s, -0.28); sh.lineTo(0.3 * s, 0.25); sh.closePath(); return sh; })()]} />
          </mesh>
        ))}
        <mesh position={[0, 3.15, 1.63]} material={M.alu}><boxGeometry args={[0.82, 0.82, 0.06]} /></mesh>
        <mesh position={[0, 3.75, -1.45]} material={M.lmDark}><boxGeometry args={[2.5, 1.45, 1.0]} /></mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 1.65, 3.5, -0.2]} rotation={[0, 0, Math.PI / 2]} material={M.lmDark}><cylinderGeometry args={[0.55, 0.55, 0.5, 24]} /></mesh>
        ))}
        <mesh position={[0, 5.35, 0]} material={M.lmGrey}><cylinderGeometry args={[0.42, 0.48, 0.55, 32]} /></mesh>
        <mesh position={[0, 5.64, 0]} material={M.dark}><torusGeometry args={[0.42, 0.04, 8, 32]} /></mesh>
        {[[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([x, z], i) => (
          <group key={i} position={[x * 1.78, 4.25, z * 1.05]} rotation={[0, x > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}><RcsQuad scale={0.9} /></group>
        ))}
        <Rod a={[0.6, 4.9, 1.0]} b={[0.6, 5.25, 1.05]} r={0.04} material={M.alu} />
        <mesh position={[0.6, 5.35, 1.1]} rotation={[-0.9, 0, 0]} material={M.alu}><sphereGeometry args={[0.32, 24, 6, 0, Math.PI * 2, 0, 0.8]} /></mesh>
        <Rod a={[-0.8, 5.0, 0.2]} b={[-1.35, 5.3, 0.15]} r={0.03} material={M.alu} />
        <mesh position={[-1.4, 5.38, 0.15]} rotation={[0, 0, 0.9]} material={M.alu}><sphereGeometry args={[0.4, 24, 6, 0, Math.PI * 2, 0, 0.8]} /></mesh>
        {[-0.9, 0.9].map((x) => <Rod key={x} a={[x, 4.9, -1.0]} b={[x * 1.15, 5.65, -1.1]} r={0.012} material={M.alu} />)}
      </group>
    </group>
  );
}

/* =========================================================
   F-1 motoru / F-1 engine   (lüle çıkışı y=0, tepe y≈5,8)
   ========================================================= */
export function F1Model() {
  const M = mats();
  const ext = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push(new THREE.Vector2(1.85 - 0.53 * Math.pow(t, 0.9), t * 2.2)); }
    return new THREE.LatheGeometry(pts, 64);
  }, []);
  const chamber = useMemo(() => {
    const prof = [[1.32, 2.2], [1.12, 2.7], [0.86, 3.25], [0.6, 3.8], [0.47, 4.15], [0.5, 4.35], [0.56, 4.6]];
    return new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 96);
  }, []);
  const duct = (pts: THREE.Vector3Tuple[], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 40, r, 12, false);
  const ducts = useMemo(() => ({
    exhaust: duct([[1.15, 3.6, 0.35], [1.4, 3.1, 0.3], [1.45, 2.55, 0.15], [1.36, 2.3, 0]], 0.13),
    fuel: duct([[1.15, 4.75, 0.35], [0.85, 4.85, 0.45], [0.45, 4.7, 0.4]], 0.11),
    lox: duct([[1.15, 4.5, 0.05], [0.8, 4.45, -0.3], [0.45, 4.6, -0.35]], 0.12),
    inA: duct([[1.15, 4.9, 0.35], [1.0, 5.4, 0.6], [0.8, 5.8, 0.7]], 0.15),
    inB: duct([[1.15, 4.9, 0.1], [1.1, 5.4, -0.4], [0.9, 5.8, -0.65]], 0.15)
  }), []);
  return (
    <group>
      <mesh geometry={ext} material={M.nozzleDark} />
      {[0.45, 0.95, 1.45, 1.95].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={M.dark}>
          <torusGeometry args={[1.85 - 0.53 * Math.pow(y / 2.2, 0.9) + 0.02, 0.035, 8, 64]} />
        </mesh>
      ))}
      <mesh geometry={chamber} material={M.tubes} />
      <mesh position={[0, 2.25, 0]} rotation={[Math.PI / 2, 0, 0]} material={M.nozzle}><torusGeometry args={[1.36, 0.13, 16, 64]} /></mesh>
      <mesh position={[0, 4.78, 0]} material={M.nozzle}><cylinderGeometry args={[0.62, 0.6, 0.38, 32]} /></mesh>
      <mesh position={[0, 5.25, 0]} material={M.dark}><cylinderGeometry args={[0.3, 0.5, 0.6, 24]} /></mesh>
      <mesh position={[0, 5.65, 0]} material={M.alu}><boxGeometry args={[0.45, 0.25, 0.45]} /></mesh>
      <mesh position={[1.15, 4.3, 0.25]} material={M.nozzle}><cylinderGeometry args={[0.42, 0.42, 1.4, 32]} /></mesh>
      <mesh position={[1.15, 5.12, 0.25]} material={M.alu}><boxGeometry args={[0.62, 0.5, 0.62]} /></mesh>
      <mesh position={[0.95, 3.7, -0.35]} material={M.dark}><boxGeometry args={[0.3, 0.4, 0.3]} /></mesh>
      {Object.entries(ducts).map(([k, g]) => <mesh key={k} geometry={g} material={k === "exhaust" ? M.nozzleDark : M.alu} />)}
    </group>
  );
}

/* =========================================================
   Alet Birimi / Instrument Unit   (halka y 0..0,91)
   ========================================================= */
export function IUModel({ action = false }: { action?: boolean }) {
  const M = mats();
  const outer = useFade(M.smSkin, action, 0.12);
  const boxes = useMemo(() => {
    const r = (s: number) => { const x = Math.sin(s * 99.1) * 43758.5; return x - Math.floor(x); };
    const list: { a: number; w: number; h: number; d: number; m: "panel" | "alu" | "gold" | "cryo" }[] = [];
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * 360 + 4;
      if ([0, 90, 250, 330, 150].some((k) => Math.abs(((a - k + 540) % 360) - 180) < 9)) continue;
      list.push({ a, w: 0.35 + r(i) * 0.4, h: 0.35 + r(i + 7) * 0.35, d: 0.18 + r(i + 3) * 0.15, m: (["panel", "alu", "gold", "cryo"] as const)[i % 4] });
    }
    return list;
  }, []);
  return (
    <group>
      <mesh position={[0, 0.455, 0]} material={outer}><cylinderGeometry args={[3.3, 3.3, 0.91, 128, 1, true]} /></mesh>
      <mesh position={[0, 0.455, 0]}>
        <cylinderGeometry args={[3.17, 3.17, 0.91, 128, 1, true]} />
        <meshStandardMaterial color="#8d939b" roughness={0.6} metalness={0.4} side={THREE.BackSide} />
      </mesh>
      {[0, 0.91].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]} material={M.alu}><ringGeometry args={[3.12, 3.32, 128]} /></mesh>
      ))}
      {boxes.map((b, i) => (
        <OnRing key={i} a={deg(b.a)} r={3.15 - b.d / 2} y={0.45}>
          <mesh material={M[b.m]}><boxGeometry args={[b.w, b.h, b.d]} /></mesh>
        </OnRing>
      ))}
      {/* LVDC */}
      <OnRing a={0} r={2.95} y={0.45}>
        <mesh material={M.panel}><boxGeometry args={[0.9, 0.62, 0.38]} /></mesh>
        {Array.from({ length: 6 }, (_, i) => <mesh key={i} position={[-0.3 + i * 0.12, 0.18, -0.2]} material={i % 3 ? M.led : M.ledAmber}><boxGeometry args={[0.04, 0.04, 0.02]} /></mesh>)}
      </OnRing>
      {/* ST-124-M */}
      <OnRing a={deg(90)} r={2.92} y={0.45}>
        <mesh material={M.alu}><boxGeometry args={[0.7, 0.7, 0.45]} /></mesh>
        <mesh position={[0, 0, -0.25]} material={M.gold}><sphereGeometry args={[0.28, 24, 16]} /></mesh>
      </OnRing>
      {/* Bataryalar / batteries */}
      <OnRing a={deg(250)} r={2.95} y={0.42}>
        {[-0.3, 0, 0.3].map((x) => <mesh key={x} position={[x, 0, 0]} material={M.dark}><boxGeometry args={[0.26, 0.5, 0.34]} /></mesh>)}
      </OnRing>
      {/* Soğutma panelleri / cold plates */}
      <OnRing a={deg(330)} r={3.08} y={0.45}>
        <mesh material={M.cryo}><boxGeometry args={[0.9, 0.7, 0.05]} /></mesh>
        {[-0.2, 0, 0.2].map((y) => <mesh key={y} position={[0, y, -0.04]} rotation={[0, 0, Math.PI / 2]} material={M.tank}><cylinderGeometry args={[0.02, 0.02, 0.85, 8]} /></mesh>)}
      </OnRing>
      {/* Telemetri / telemetry */}
      <OnRing a={deg(150)} r={2.98} y={0.45}>
        <mesh material={M.panel}><boxGeometry args={[0.7, 0.55, 0.3]} /></mesh>
      </OnRing>
      {[deg(20), deg(200)].map((a) => (
        <OnRing key={a} a={a} r={3.32} y={0.45}><mesh position={[0, 0, 0.12]} material={M.dark}><boxGeometry args={[0.06, 0.35, 0.25]} /></mesh></OnRing>
      ))}
    </group>
  );
}

/* =========================================================
   Uzay aracı yığını / spacecraft stack (SLA tabanı y=0)
   ========================================================= */
const SLA_H = 8.5, SLA_RB = 3.3, SLA_RT = 1.955;

function Petal({ a, open }: { a: number; open: boolean }) {
  const M = mats();
  const pivot = useRef<THREE.Group>(null!);
  useFrame((_, dt) => {
    pivot.current.rotation.x = damp(pivot.current.rotation.x, open ? deg(52) : 0, open ? 1.4 : 3, dt);
  });
  return (
    <group rotation={[0, a, 0]}>
      <group ref={pivot} position={[0, 0, SLA_RB]}>
        <mesh position={[0, SLA_H / 2, -SLA_RB]} material={M.paintWhite}>
          <cylinderGeometry args={[SLA_RT, SLA_RB, SLA_H, 24, 1, true, -Math.PI / 4 + 0.004, Math.PI / 2 - 0.008]} />
        </mesh>
      </group>
    </group>
  );
}

export function StackModel({ action = false }: { action?: boolean }) {
  const M = mats();
  const csm = useRef<THREE.Group>(null!);
  const les = useRef<THREE.Group>(null!);
  useFrame((_, dt) => {
    csm.current.position.y = damp(csm.current.position.y, action ? 5.5 : 0, 1.1, dt);
    les.current.position.y = damp(les.current.position.y, action ? 30 : 0, action ? 0.9 : 4, dt);
    les.current.visible = les.current.position.y < 24;
  });
  // Bacak ayakları BPC konisinin yüzeyine oturur (y=6,6'da koni yarıçapı ≈ 0,97)
  // leg feet sit on the BPC cone's surface (cone radius ≈ 0.97 at y=6.6)
  const legs: [number, number][] = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
  const LEG_Y0 = 6.55, LEG_Y1 = 10.3, K0 = 0.66, K1 = 0.3;
  const legK = (y: number) => K0 + ((y - LEG_Y0) / (LEG_Y1 - LEG_Y0)) * (K1 - K0);
  return (
    <group>
      {[0, 90, 180, 270].map((d) => <Petal key={d} a={deg(d + 45)} open={action} />)}
      <mesh position={[0, 0.02, 0]} material={M.dark}><cylinderGeometry args={[SLA_RB, SLA_RB, 0.04, 64]} /></mesh>
      <group position={[0, 0.3, 0]} scale={0.95}><LMModel folded /></group>
      <group ref={csm} name="csm">
        <group position={[0, SLA_H, 0]}><SMModel stowed /></group>
        <group position={[0, SLA_H + 4.27, 0]}><CMModel bare={!action} /></group>
        <group ref={les} name="les">
          <mesh position={[0, SLA_H + 4.25 + 1.65, 0]} material={M.white}><cylinderGeometry args={[0.55, 2.02, 3.3, 64, 1, true]} /></mesh>
          <mesh position={[0, SLA_H + 4.25 + 3.3, 0]} material={M.white}><cylinderGeometry args={[0.55, 0.55, 0.06, 32]} /></mesh>
          {legs.map(([x, z], i) => (
            <Rod key={i} a={[x * K0, SLA_H + LEG_Y0, z * K0]} b={[x * K1, SLA_H + LEG_Y1, z * K1]} r={0.07} material={M.red} />
          ))}
          {[8.1, 9.2].map((y) => (
            <mesh key={y} position={[0, SLA_H + y, 0]} rotation={[Math.PI / 2, 0, Math.PI / 4]} material={M.red}><torusGeometry args={[legK(y) * Math.SQRT2, 0.05, 6, 4]} /></mesh>
          ))}
          {legs.map(([x, z], i) => (
            <mesh key={"f" + i} position={[x * K0, SLA_H + LEG_Y0 + 0.02, z * K0]} material={M.dark}><boxGeometry args={[0.24, 0.12, 0.24]} /></mesh>
          ))}
          <mesh position={[0, SLA_H + 10.45, 0]} material={M.nozzle}><cylinderGeometry args={[0.33, 0.45, 0.3, 16]} /></mesh>
          <mesh position={[0, SLA_H + 12.95, 0]} material={M.white}><cylinderGeometry args={[0.33, 0.33, 4.7, 24]} /></mesh>
          <mesh position={[0, SLA_H + 15.95, 0]} material={M.black}><cylinderGeometry args={[0.09, 0.33, 1.3, 24]} /></mesh>
          <mesh position={[0, SLA_H + 16.65, 0]} material={M.black}><sphereGeometry args={[0.16, 12, 12]} /></mesh>
        </group>
      </group>
    </group>
  );
}

export const MODELS: Record<string, (p: { action: boolean }) => React.JSX.Element> = {
  stack: StackModel,
  cm: CMModel,
  sm: SMModel,
  lm: LMModel,
  f1: () => <F1Model />,
  iu: IUModel,
  ...MODELS2
};
