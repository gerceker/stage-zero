import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Bell, OnRing, Rod, damp, mats, useFade } from "./kit";

/* Falcon 9, Soyuz ve Ariane 5 parça modelleri. Birimler metre, y yukarı.
   Component models for Falcon 9, Soyuz and Ariane 5. Units are metres, y is up. */

const deg = (d: number) => (d * Math.PI) / 180;

let _x: ReturnType<typeof buildExtra> | null = null;
function buildExtra() {
  return {
    solar: new THREE.MeshStandardMaterial({ color: "#1b2438", roughness: 0.25, metalness: 0.6, side: THREE.DoubleSide }),
    solarCell: new THREE.MeshStandardMaterial({ color: "#26365c", roughness: 0.2, metalness: 0.7, side: THREE.DoubleSide }),
    soyuzGreen: new THREE.MeshStandardMaterial({ color: "#6f7a5e", roughness: 0.85 }),
    soyuzBlanket: new THREE.MeshStandardMaterial({ color: "#8c8466", roughness: 0.9 }),
    copper: new THREE.MeshStandardMaterial({ color: "#8a5a3a", roughness: 0.35, metalness: 0.9, side: THREE.DoubleSide }),
    soot: new THREE.MeshStandardMaterial({ color: "#2b2622", roughness: 0.95 }),
    carbon: new THREE.MeshStandardMaterial({ color: "#1a1c20", roughness: 0.45, metalness: 0.2 }),
    seat: new THREE.MeshStandardMaterial({ color: "#f0f0f0", roughness: 0.5 }),
    seatDark: new THREE.MeshStandardMaterial({ color: "#2a2d33", roughness: 0.7 }),
    screen: new THREE.MeshStandardMaterial({ color: "#0d1830", emissive: "#2a6cff", emissiveIntensity: 0.9, roughness: 0.2 }),
    propellant: new THREE.MeshStandardMaterial({ color: "#c7b28a", roughness: 0.95, side: THREE.DoubleSide }),
    bore: new THREE.MeshStandardMaterial({ color: "#3a3329", roughness: 1, side: THREE.DoubleSide }),
    kapton: new THREE.MeshStandardMaterial({ color: "#8c6cb5", roughness: 0.3, metalness: 0.7 }),
    mirror: new THREE.MeshStandardMaterial({ color: "#e6b43c", roughness: 0.15, metalness: 1 }),
    fairing: new THREE.MeshStandardMaterial({ color: "#f4f5f7", roughness: 0.5, side: THREE.DoubleSide }),
    lattice: new THREE.MeshStandardMaterial({ color: "#3a3f49", roughness: 0.6, metalness: 0.5 })
  };
}
const X = () => (_x ||= buildExtra());

/** Yumuşak hareket eden değer / a smoothly animated 0..1 value */
function useEase(on: boolean, rate = 2) {
  const v = useRef(on ? 1 : 0);
  useFrame((_, dt) => { v.current = damp(v.current, on ? 1 : 0, rate, dt); });
  return v;
}

/** Torna profili / lathe from [r, y] pairs */
function lathe(prof: number[][], seg = 64, phiStart = 0, phiLength = Math.PI * 2) {
  return new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), seg, phiStart, phiLength);
}

/** Basit motor: nozul + yanma odası + enjektör kubbesi / simple engine: nozzle + chamber + dome */
function Thruster({ exitR, len, throat, chamberR, chamberH, material, position }: { exitR: number; len: number; throat: number; chamberR: number; chamberH: number; material: THREE.Material; position?: THREE.Vector3Tuple }) {
  const M = mats();
  return (
    <group position={position}>
      <Bell exitR={exitR} len={len} throat={throat} material={material} position={[0, len, 0]} />
      <mesh position={[0, len + chamberH / 2, 0]} material={M.nozzle}><cylinderGeometry args={[chamberR, throat * 1.15, chamberH, 24]} /></mesh>
      <mesh position={[0, len + chamberH + 0.06, 0]} material={M.dark}><cylinderGeometry args={[chamberR * 0.7, chamberR, 0.12, 24]} /></mesh>
    </group>
  );
}

/* =========================================================
   Crew Dragon (gövde 0..2,8 · kapsül 2,8..6,0 · burun 6,0..6,9)
   ========================================================= */
const DR_B = 2.0, DR_T = 1.15, DR_Y0 = 3.1, DR_Y1 = 6.0;
const drR = (y: number) => DR_B - ((y - DR_Y0) / (DR_Y1 - DR_Y0)) * (DR_B - DR_T);
const DR_TILT = Math.atan((DR_B - DR_T) / (DR_Y1 - DR_Y0));

export function CrewDragonModel({ action = false }: { action?: boolean }) {
  const M = mats(), E = X();
  const shell = useFade(M.white, action, 0.1);
  const nose = useRef<THREE.Group>(null!);
  const open = useEase(action, 1.6);
  useFrame(() => { nose.current.rotation.x = open.current * 1.75; });
  return (
    <group>
      {/* Gövde (trunk): bir yarısı güneş paneli, diğer yarısı radyatör / trunk: half solar array, half radiator */}
      <mesh position={[0, 1.4, 0]} material={M.radiator}><cylinderGeometry args={[1.85, 1.85, 2.8, 64, 1, true, Math.PI, Math.PI]} /></mesh>
      <mesh position={[0, 1.4, 0]} material={E.solar}><cylinderGeometry args={[1.86, 1.86, 2.5, 64, 1, true, 0, Math.PI]} /></mesh>
      {Array.from({ length: 10 }, (_, i) => (
        <mesh key={i} position={[0, 0.3 + i * 0.25, 0]} material={E.solarCell}><cylinderGeometry args={[1.865, 1.865, 0.02, 64, 1, true, 0, Math.PI]} /></mesh>
      ))}
      <mesh position={[0, 0.05, 0]} material={M.dark}><cylinderGeometry args={[1.85, 1.85, 0.1, 64]} /></mesh>
      {[45, 135, 225, 315].map((d) => (
        <OnRing key={d} a={deg(d)} r={1.85} y={0.6}>
          <mesh position={[0, 0, 0.35]} material={M.white}><boxGeometry args={[0.08, 1.1, 0.7]} /></mesh>
        </OnRing>
      ))}

      {/* Isı kalkanı / heat shield */}
      <mesh position={[0, 2.95, 0]} material={M.heat}><cylinderGeometry args={[DR_B, 1.9, 0.3, 64]} /></mesh>
      <mesh position={[0, 2.82, 0]} material={M.heat}><sphereGeometry args={[1.95, 48, 12, 0, Math.PI * 2, Math.PI * 0.82, Math.PI * 0.18]} /></mesh>

      {/* Kapsül gövdesi / capsule body */}
      <mesh position={[0, (DR_Y0 + DR_Y1) / 2, 0]} material={shell}><cylinderGeometry args={[DR_T, DR_B, DR_Y1 - DR_Y0, 64, 1, true]} /></mesh>
      <mesh position={[0, DR_Y1, 0]} rotation={[-Math.PI / 2, 0, 0]} material={shell}><ringGeometry args={[0.55, DR_T, 48]} /></mesh>
      {/* Pencereler / windows */}
      {[-35, -10, 15, 40].map((d, i) => (
        <OnRing key={d} a={deg(d)} r={drR(4.85) + 0.01} y={4.85 + (i % 2) * 0.12} tilt={DR_TILT}>
          <mesh material={M.glass}><circleGeometry args={[0.13, 20]} /></mesh>
        </OnRing>
      ))}
      {/* Yan kapak / side hatch */}
      <OnRing a={deg(-90)} r={drR(4.2) + 0.01} y={4.2} tilt={DR_TILT}>
        <mesh material={M.alu}><circleGeometry args={[0.45, 32]} /></mesh>
        <mesh position={[0, 0, 0.01]} material={M.glass}><circleGeometry args={[0.12, 20]} /></mesh>
      </OnRing>
      {/* SuperDraco çiftleri / SuperDraco pairs */}
      {[45, 135, 225, 315].map((d) => (
        <OnRing key={d} a={deg(d)} r={drR(3.75) + 0.01} y={3.75} tilt={DR_TILT}>
          <mesh material={M.dark}><planeGeometry args={[0.55, 0.75]} /></mesh>
          {[-0.13, 0.13].map((x) => (
            <mesh key={x} position={[x, -0.12, 0.02]} rotation={[Math.PI / 2, 0, 0]} material={M.nozzleDark}><cylinderGeometry args={[0.07, 0.1, 0.05, 16]} /></mesh>
          ))}
        </OnRing>
      ))}
      {/* Draco iticileri / Draco thrusters */}
      {Array.from({ length: 8 }, (_, i) => (
        <OnRing key={i} a={deg(i * 45 + 22)} r={drR(5.55) + 0.01} y={5.55} tilt={DR_TILT}>
          <mesh material={M.dark}><circleGeometry args={[0.06, 12]} /></mesh>
        </OnRing>
      ))}

      {/* Kenetlenme adaptörü / docking adapter */}
      <mesh position={[0, 6.12, 0]} material={M.alu}><cylinderGeometry args={[0.55, 0.6, 0.25, 40]} /></mesh>
      <mesh position={[0, 6.28, 0]} rotation={[Math.PI / 2, 0, 0]} material={M.dark}><torusGeometry args={[0.52, 0.05, 8, 40]} /></mesh>

      {/* Burun kapağı: ön kenardan menteşeli / nose cone hinged at its front edge */}
      <group position={[0, DR_Y1, 0.95]}>
        <group ref={nose}>
          <group position={[0, 0, -0.95]}>
            <mesh position={[0, 0.42, 0]} material={M.white}><cylinderGeometry args={[0.35, DR_T, 0.84, 48]} /></mesh>
            <mesh position={[0, 0.84, 0]} material={M.white}><sphereGeometry args={[0.35, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
          </group>
        </group>
      </group>

      {/* İç mekan: dört koltuk ve dokunmatik ekranlar / interior: four seats and touchscreens */}
      <group visible={action}>
        <mesh position={[0, 3.12, 0]} material={M.panel}><cylinderGeometry args={[1.85, 1.85, 0.04, 48]} /></mesh>
        {[-1.05, -0.35, 0.35, 1.05].map((x) => (
          <group key={x} position={[x, 3.55, -0.15]} rotation={[0.35, 0, 0]}>
            <mesh material={E.seat}><boxGeometry args={[0.55, 0.12, 1.25]} /></mesh>
            <mesh position={[0, 0.38, -0.58]} rotation={[-1.2, 0, 0]} material={E.seat}><boxGeometry args={[0.55, 0.12, 0.8]} /></mesh>
            <mesh position={[0, 0.12, 0.2]} material={E.seatDark}><boxGeometry args={[0.45, 0.1, 0.7]} /></mesh>
          </group>
        ))}
        <group position={[0, 4.55, 0.85]} rotation={[-0.75, 0, 0]}>
          <mesh material={M.panel}><boxGeometry args={[2.0, 0.5, 0.06]} /></mesh>
          {[-0.62, 0, 0.62].map((x) => <mesh key={x} position={[x, 0, 0.035]} material={E.screen}><planeGeometry args={[0.56, 0.4]} /></mesh>)}
        </group>
      </group>
    </group>
  );
}

/* =========================================================
   Falcon 9 birinci aşama tabanı: Octaweb, 9 Merlin, iniş bacakları
   Falcon 9 first-stage base: Octaweb, nine Merlins, landing legs
   ========================================================= */
const F9R = 1.83, HINGE_Y = 1.75, LEG_L = 7.6, LEG_OPEN = 1.83;

function F9Leg({ a, deploy }: { a: number; deploy: React.MutableRefObject<number> }) {
  const M = mats(), E = X();
  const leg = useRef<THREE.Group>(null!);
  const strut = useRef<THREE.Mesh>(null!);
  const body = new THREE.Vector3(0, 6.4, F9R + 0.05);
  useFrame(() => {
    const th = deploy.current * LEG_OPEN;
    leg.current.rotation.x = th;
    // İtme pistonu: gövdedeki bağlantıdan bacağın ortasına / pusher strut from the body to mid-leg
    const p = new THREE.Vector3(0, HINGE_Y + Math.cos(th) * LEG_L * 0.55, F9R + 0.25 + Math.sin(th) * LEG_L * 0.55);
    const mid = body.clone().add(p).multiplyScalar(0.5);
    strut.current.position.copy(mid);
    strut.current.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.clone().sub(body).normalize());
    strut.current.scale.set(1, body.distanceTo(p), 1);
  });
  return (
    <group rotation={[0, a, 0]}>
      <group position={[0, HINGE_Y, F9R + 0.25]}>
        <group ref={leg}>
          <mesh position={[0, LEG_L / 2, 0]} material={E.carbon}><boxGeometry args={[0.9, LEG_L, 0.28]} /></mesh>
          <mesh position={[0, LEG_L / 2, 0.15]} material={M.dark}><boxGeometry args={[0.18, LEG_L * 0.95, 0.06]} /></mesh>
          {/* Ayak / foot pad */}
          <mesh position={[0, LEG_L, 0]} material={M.alu}><boxGeometry args={[0.95, 0.2, 0.55]} /></mesh>
        </group>
      </group>
      <mesh ref={strut} material={M.alu}><cylinderGeometry args={[0.07, 0.07, 1, 10]} /></mesh>
      <mesh position={[0, HINGE_Y, F9R + 0.1]} material={M.dark}><boxGeometry args={[1.0, 0.3, 0.3]} /></mesh>
    </group>
  );
}

export function F9AftModel({ action = false }: { action?: boolean }) {
  const M = mats(), E = X();
  const deploy = useEase(action, 0.9);
  const ring = useMemo(() => [[0, 0] as [number, number], ...Array.from({ length: 8 }, (_, k) => [Math.cos((k * Math.PI) / 4) * 1.18, Math.sin((k * Math.PI) / 4) * 1.18] as [number, number])], []);
  return (
    <group>
      {/* Gövde / tank wall */}
      <mesh position={[0, 5.9, 0]} material={M.white}><cylinderGeometry args={[F9R, F9R, 8.2, 64, 1, true]} /></mesh>
      <mesh position={[0, 10.0, 0]} rotation={[-Math.PI / 2, 0, 0]} material={M.dark}><circleGeometry args={[F9R, 64]} /></mesh>
      <mesh position={[0, 1.95, 0]} material={E.soot}><cylinderGeometry args={[F9R + 0.01, F9R + 0.01, 0.6, 64, 1, true]} /></mesh>
      {/* Octaweb ve ısı kalkanı / Octaweb and heat shield */}
      <mesh position={[0, 1.6, 0]} material={M.dark}><cylinderGeometry args={[F9R, F9R, 0.2, 8]} /></mesh>
      {ring.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <Bell exitR={0.45} len={1.35} throat={0.14} material={i === 0 ? E.copper : M.nozzleDark} position={[0, 1.5, 0]} />
          <mesh position={[0, 1.42, 0]} material={E.soot}><cylinderGeometry args={[0.24, 0.2, 0.2, 16]} /></mesh>
        </group>
      ))}
      {[0, 1, 2, 3].map((k) => <F9Leg key={k} a={Math.PI / 4 + (k * Math.PI) / 2} deploy={deploy} />)}
      {/* Yakıt aktarım boruları / propellant feed lines */}
      <mesh position={[0, 5.9, 0]} material={M.alu}><cylinderGeometry args={[0.2, 0.2, 8.2, 16]} /></mesh>
    </group>
  );
}

/* =========================================================
   Merlin 1D (çıkış y=0, tepe ~2,45 m)
   ========================================================= */
export function MerlinModel() {
  const M = mats(), E = X();
  const nozzle = useMemo(() => lathe([[0.46, 0], [0.4, 0.35], [0.31, 0.75], [0.2, 1.1], [0.14, 1.32], [0.15, 1.42], [0.22, 1.55], [0.22, 1.95], [0.18, 2.05]], 64), []);
  const duct = (pts: THREE.Vector3Tuple[], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 40, r, 12, false);
  const d = useMemo(() => ({
    gg: duct([[0.42, 1.55, 0.1], [0.5, 1.2, 0.15], [0.48, 0.7, 0.2], [0.45, 0.35, 0.22]], 0.06),
    fuel: duct([[0.4, 1.95, -0.05], [0.3, 2.05, -0.15], [0.12, 2.05, -0.12]], 0.06),
    lox: duct([[0.4, 2.1, 0.1], [0.25, 2.2, 0.15], [0.1, 2.15, 0.1]], 0.07),
    in1: duct([[0.42, 2.15, 0], [0.42, 2.4, -0.1], [0.3, 2.6, -0.2]], 0.08)
  }), []);
  return (
    <group>
      <mesh geometry={nozzle} material={E.copper} />
      {[0.3, 0.6, 0.9].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={M.dark}><torusGeometry args={[0.46 - y * 0.2 + 0.01, 0.012, 6, 48]} /></mesh>
      ))}
      <mesh position={[0, 2.12, 0]} material={M.alu}><cylinderGeometry args={[0.16, 0.2, 0.15, 24]} /></mesh>
      <mesh position={[0, 2.3, 0]} material={M.dark}><cylinderGeometry args={[0.1, 0.14, 0.22, 16]} /></mesh>
      <mesh position={[0, 2.45, 0]} material={M.alu}><boxGeometry args={[0.22, 0.1, 0.22]} /></mesh>
      {/* Turbopompa ve gaz üreteci / turbopump and gas generator */}
      <mesh position={[0.42, 1.85, 0.02]} rotation={[0, 0, Math.PI / 2]} material={M.nozzle}><cylinderGeometry args={[0.15, 0.15, 0.36, 24]} /></mesh>
      <mesh position={[0.42, 2.12, 0.02]} material={M.alu}><cylinderGeometry args={[0.12, 0.15, 0.2, 24]} /></mesh>
      <mesh position={[0.4, 1.6, 0.12]} material={M.dark}><sphereGeometry args={[0.07, 16, 12]} /></mesh>
      {/* TEA-TEB ateşleyici kartuşu / TEA-TEB igniter cartridge */}
      <mesh position={[-0.3, 2.05, 0.05]} material={M.ledAmber}><boxGeometry args={[0.08, 0.14, 0.08]} /></mesh>
      {/* Hidrolik eyleyiciler / gimbal actuators */}
      <Rod a={[0.18, 1.7, 0.15]} b={[0.3, 2.45, 0.3]} r={0.03} material={M.alu} />
      <Rod a={[-0.18, 1.7, 0.15]} b={[-0.3, 2.45, 0.3]} r={0.03} material={M.alu} />
      {Object.entries(d).map(([k, g]) => <mesh key={k} geometry={g} material={k === "gg" ? E.soot : M.alu} />)}
    </group>
  );
}

/* =========================================================
   Soyuz MS: servis (0..2,3) · iniş (2,3..4,4) · yörünge (4,4..7,0) modülleri
   ========================================================= */
function SolarWing({ side }: { side: 1 | -1 }) {
  const E = X(), M = mats();
  return (
    <group position={[side * 1.3, 1.6, 0]}>
      <mesh position={[side * 0.35, 0, 0]} material={M.alu}><boxGeometry args={[0.7, 0.08, 0.08]} /></mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[side * (0.95 + i * 1.05), 0, 0]} rotation={[0, 0, 0]} material={E.solarCell}>
          <boxGeometry args={[1.0, 0.03, 1.15]} />
        </mesh>
      ))}
    </group>
  );
}

export function SoyuzSCModel({ action = false }: { action?: boolean }) {
  const M = mats(), E = X();
  const dm = useRef<THREE.Group>(null!);
  const om = useRef<THREE.Group>(null!);
  const sep = useEase(action, 1.4);
  const dmShell = useFade(E.soyuzBlanket, action, 0.14);
  useFrame(() => {
    dm.current.position.y = sep.current * 0.9;
    om.current.position.y = sep.current * 2.0;
  });
  const dmGeo = useMemo(() => lathe([[0.95, 2.3], [1.09, 2.42], [1.07, 2.9], [0.98, 3.4], [0.82, 3.9], [0.6, 4.3], [0.45, 4.4]], 64), []);
  const omGeo = useMemo(() => {
    const prof: number[][] = [];
    for (let i = 0; i <= 16; i++) { const t = i / 16; const a = -Math.PI / 2 + t * Math.PI; prof.push([Math.max(0.42, Math.cos(a) * 1.12), 5.7 + Math.sin(a) * 1.25]); }
    return lathe(prof, 64);
  }, []);
  return (
    <group>
      {/* Servis modülü / service module */}
      <mesh position={[0, 0.7, 0]} material={E.soyuzGreen}><cylinderGeometry args={[1.36, 1.36, 1.4, 48]} /></mesh>
      <mesh position={[0, 1.85, 0]} material={E.soyuzGreen}><cylinderGeometry args={[1.1, 1.36, 0.9, 48]} /></mesh>
      <mesh position={[0, 0.7, 0]} material={M.radiator}><cylinderGeometry args={[1.37, 1.37, 0.8, 48, 1, true, 0.5, 1.2]} /></mesh>
      <Bell exitR={0.22} len={0.4} throat={0.07} material={M.nozzleDark} position={[0, 0.02, 0]} />
      {[45, 135, 225, 315].map((d) => (
        <OnRing key={d} a={deg(d)} r={1.36} y={0.25}><mesh material={M.dark}><boxGeometry args={[0.25, 0.25, 0.12]} /></mesh></OnRing>
      ))}
      <SolarWing side={1} />
      <SolarWing side={-1} />

      {/* İniş modülü / descent module */}
      <group ref={dm} name="dm">
        <mesh geometry={dmGeo} material={dmShell} />
        <mesh position={[0, 2.33, 0]} material={M.heat}><cylinderGeometry args={[0.98, 0.95, 0.08, 48]} /></mesh>
        <OnRing a={deg(20)} r={0.98} y={3.35} tilt={0.3}><mesh material={M.glass}><circleGeometry args={[0.1, 16]} /></mesh></OnRing>
        <OnRing a={deg(-25)} r={0.85} y={3.8} tilt={0.45}><mesh material={M.glass}><circleGeometry args={[0.09, 16]} /></mesh></OnRing>
        {/* Üç Kazbek koltuğu / three Kazbek seats */}
        <group visible={action}>
          {[-0.5, 0, 0.5].map((x, i) => (
            <group key={x} position={[x, 2.75, 0.1]} rotation={[0.9, (i - 1) * -0.35, 0]}>
              <mesh material={M.couch}><boxGeometry args={[0.42, 0.1, 1.0]} /></mesh>
              <mesh position={[0, 0.28, -0.45]} rotation={[-1.2, 0, 0]} material={M.couch}><boxGeometry args={[0.42, 0.1, 0.5]} /></mesh>
            </group>
          ))}
          <mesh position={[0, 3.55, 0.55]} rotation={[-0.6, 0, 0]} material={M.panel}><boxGeometry args={[0.9, 0.35, 0.05]} /></mesh>
        </group>
      </group>

      {/* Yörünge modülü ve kenetlenme sistemi / orbital module and docking system */}
      <group ref={om} name="om">
        <mesh geometry={omGeo} material={E.soyuzGreen} />
        <mesh position={[0, 6.98, 0]} material={M.alu}><cylinderGeometry args={[0.42, 0.45, 0.12, 32]} /></mesh>
        <mesh position={[0, 7.25, 0]} material={M.alu}><cylinderGeometry args={[0.05, 0.12, 0.45, 12]} /></mesh>
        <Rod a={[0.5, 6.6, 0.6]} b={[0.9, 7.4, 0.9]} r={0.02} material={M.alu} />
        <Rod a={[-0.6, 6.5, -0.5]} b={[-1.1, 7.1, -0.8]} r={0.02} material={M.alu} />
        <OnRing a={deg(0)} r={1.12} y={5.7}><mesh material={M.glass}><circleGeometry args={[0.1, 16]} /></mesh></OnRing>
      </group>
    </group>
  );
}

/* =========================================================
   RD-107A: dört yanma odası + iki vernier (çıkış y=0)
   ========================================================= */
export function RD107Model() {
  const M = mats(), E = X();
  return (
    <group>
      {[[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]].map(([x, z], i) => (
        <Thruster key={i} exitR={0.36} len={1.05} throat={0.12} chamberR={0.22} chamberH={0.55} material={E.copper} position={[x, 0, z]} />
      ))}
      {/* Ortak çerçeve / common thrust frame */}
      <mesh position={[0, 1.78, 0]} material={M.dark}><boxGeometry args={[1.5, 0.1, 1.5]} /></mesh>
      {/* Turbopompa ve hidrojen peroksit tankı / turbopump and hydrogen peroxide tank */}
      <mesh position={[0, 2.15, 0]} rotation={[0, 0, Math.PI / 2]} material={M.nozzle}><cylinderGeometry args={[0.3, 0.3, 0.9, 32]} /></mesh>
      <mesh position={[0, 2.15, 0]} rotation={[0, 0, Math.PI / 2]} material={M.alu}><cylinderGeometry args={[0.33, 0.33, 0.18, 32]} /></mesh>
      <mesh position={[0.1, 2.8, -0.35]} material={M.cryo}><capsuleGeometry args={[0.26, 0.5, 8, 24]} /></mesh>
      <Rod a={[-0.3, 2.0, 0.2]} b={[-0.4, 1.7, 0.4]} r={0.06} material={M.alu} />
      <Rod a={[0.3, 2.0, 0.2]} b={[0.4, 1.7, 0.4]} r={0.06} material={M.alu} />
      <Rod a={[-0.3, 2.0, -0.2]} b={[-0.4, 1.7, -0.4]} r={0.06} material={M.alu} />
      <Rod a={[0.3, 2.0, -0.2]} b={[0.4, 1.7, -0.4]} r={0.06} material={M.alu} />
      {/* Vernier motorları (yönlendirme) / vernier steering engines */}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 1.05, 0.55, 0]} rotation={[0, 0, s * 0.12]}>
          <Thruster exitR={0.13} len={0.42} throat={0.05} chamberR={0.09} chamberH={0.25} material={M.nozzleDark} />
          <mesh position={[0, 0.8, 0]} rotation={[Math.PI / 2, 0, 0]} material={M.alu}><cylinderGeometry args={[0.06, 0.06, 0.3, 12]} /></mesh>
          <Rod a={[0, 0.8, 0]} b={[-s * 0.45, 1.25, 0]} r={0.04} material={M.alu} />
        </group>
      ))}
    </group>
  );
}

/* =========================================================
   Ariane 5 uzun kaporta ve içinde katlı James Webb (kaporta tabanı y=0)
   ========================================================= */
const FR = 2.7;
function FairingHalf({ side, open }: { side: 1 | -1; open: React.MutableRefObject<number> }) {
  const E = X();
  const g = useRef<THREE.Group>(null!);
  const geo = useMemo(() => {
    const prof: number[][] = [[FR, 0], [FR, 11.4]];
    for (let i = 1; i <= 14; i++) { const t = i / 14; prof.push([FR * Math.cos(t * Math.PI / 2) * 0.98 + 0.05 * (1 - t), 11.4 + 5.6 * Math.sin(t * Math.PI / 2)]); }
    return lathe(prof, 48, side > 0 ? 0 : Math.PI, Math.PI);
  }, [side]);
  useFrame(() => {
    const k = open.current;
    g.current.rotation.z = -side * k * 0.55;
    g.current.position.x = side * (FR + k * 1.2);
  });
  return (
    <group ref={g} position={[side * FR, 0, 0]}>
      <mesh geometry={geo} position={[-side * FR, 0, 0]} material={E.fairing} />
    </group>
  );
}

function hexShape(R: number) {
  const s = new THREE.Shape();
  for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; const p = [Math.cos(a) * R, Math.sin(a) * R]; if (i) s.lineTo(p[0], p[1]); else s.moveTo(p[0], p[1]); }
  s.closePath();
  return s;
}

function Webb() {
  const M = mats(), E = X();
  const R = 0.62, w = R * Math.sqrt(3);
  const hex = useMemo(() => new THREE.ExtrudeGeometry(hexShape(R * 0.96), { depth: 0.08, bevelEnabled: false }), []);
  // Altıgen ızgara: halka 1 ve 2 (18 parça); q=±2 sütunları katlanan kanatlar
  // hex grid rings 1 and 2 (18 segments); columns q=±2 are the folding wings
  const cells = useMemo(() => {
    const out: { q: number; x: number; y: number }[] = [];
    for (let q = -2; q <= 2; q++) for (let r = -2; r <= 2; r++) {
      const s = -q - r, dist = Math.max(Math.abs(q), Math.abs(r), Math.abs(s));
      if (dist < 1 || dist > 2) continue;
      out.push({ q, x: 1.5 * R * q, y: w * (r + q / 2) });
    }
    return out;
  }, [R, w]);
  const hinge = 1.5 * R * 1.5;
  const seg = (c: { x: number; y: number }, k: number) => (
    <mesh key={k} geometry={hex} position={[c.x, c.y, 0]} material={E.mirror} />
  );
  return (
    <group>
      {/* Adaptör ve uzay aracı gövdesi / adapter and spacecraft bus */}
      <mesh position={[0, 0.6, 0]} material={M.alu}><cylinderGeometry args={[1.4, 1.95, 1.2, 48]} /></mesh>
      <mesh position={[0, 1.9, 0]} material={M.dark}><boxGeometry args={[2.0, 1.4, 2.0]} /></mesh>
      {/* Katlı güneş kalkanı paletleri / folded sunshield pallets */}
      <mesh position={[0, 4.0, 1.75]} material={E.kapton}><boxGeometry args={[3.2, 4.2, 0.35]} /></mesh>
      <mesh position={[0, 4.6, -1.75]} material={E.kapton}><boxGeometry args={[3.2, 5.4, 0.35]} /></mesh>
      {/* Ayna destek yapısı / backplane */}
      <mesh position={[0, 7.4, -0.35]} material={M.black}><boxGeometry args={[2.1, 5.2, 0.5]} /></mesh>
      {/* Birincil ayna / primary mirror */}
      <group position={[0, 7.4, 0.0]} scale={0.9}>
        {cells.filter((c) => Math.abs(c.q) < 2).map(seg)}
        {[-1, 1].map((s) => (
          <group key={s} position={[s * hinge, 0, 0]} rotation={[0, s * 1.6, 0]}>
            <group position={[-s * hinge, 0, 0]}>{cells.filter((c) => c.q === 2 * s).map((c, i) => seg(c, 100 + i))}</group>
          </group>
        ))}
      </group>
      {/* İkincil ayna, katlı tripod üzerinde / secondary mirror on its folded tripod */}
      <Rod a={[-1.2, 9.6, 0.15]} b={[0, 6.2, 1.35]} r={0.04} material={M.black} />
      <Rod a={[1.2, 9.6, 0.15]} b={[0, 6.2, 1.35]} r={0.04} material={M.black} />
      <Rod a={[0, 4.9, 0.15]} b={[0, 6.2, 1.35]} r={0.04} material={M.black} />
      <mesh position={[0, 6.05, 1.45]} rotation={[0.3, 0, 0]} material={E.mirror}><cylinderGeometry args={[0.37, 0.37, 0.08, 24]} /></mesh>
    </group>
  );
}

export function ArianeFairingModel({ action = false }: { action?: boolean }) {
  const M = mats();
  const open = useEase(action, 0.9);
  return (
    <group>
      {/* Donanım bölmesi dilimi / slice of the equipment bay */}
      <mesh position={[0, -0.6, 0]} material={M.smSkin}><cylinderGeometry args={[FR, FR, 1.2, 64]} /></mesh>
      <mesh position={[0, -0.35, 0]} material={M.dark}><cylinderGeometry args={[FR + 0.01, FR + 0.01, 0.15, 64, 1, true]} /></mesh>
      <group name="webb"><Webb /></group>
      <FairingHalf side={1} open={open} />
      <FairingHalf side={-1} open={open} />
    </group>
  );
}

/* =========================================================
   Vulcain 2 (çıkış y=0, tepe ~3,5 m)
   ========================================================= */
export function Vulcain2Model() {
  const M = mats(), E = X();
  const ext = useMemo(() => lathe([[1.05, 0], [0.95, 0.4], [0.82, 0.9], [0.68, 1.4], [0.55, 1.9], [0.47, 2.15]], 72), []);
  const regen = useMemo(() => lathe([[0.47, 2.15], [0.33, 2.45], [0.2, 2.68], [0.15, 2.8], [0.17, 2.9], [0.24, 3.0], [0.25, 3.2], [0.2, 3.3]], 64), []);
  const duct = (pts: THREE.Vector3Tuple[], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 40, r, 12, false);
  const d = useMemo(() => ({
    h2: duct([[0.62, 2.85, 0], [0.45, 3.05, 0.1], [0.22, 3.15, 0.1]], 0.07),
    o2: duct([[-0.62, 2.85, 0], [-0.45, 3.1, -0.1], [-0.22, 3.2, -0.1]], 0.07),
    ggA: duct([[0.62, 2.55, 0.15], [0.7, 2.1, 0.3], [0.68, 1.75, 0.2]], 0.07),
    ggB: duct([[-0.62, 2.55, -0.15], [-0.7, 2.1, -0.3], [-0.68, 1.75, -0.2]], 0.07)
  }), []);
  return (
    <group>
      <mesh geometry={ext} material={M.nozzleDark} />
      <mesh geometry={regen} material={M.tubes} />
      {/* Gaz üreteci egzozunu nozula üfleyen halka / manifold dumping gas-generator exhaust into the nozzle */}
      <mesh position={[0, 1.72, 0]} rotation={[Math.PI / 2, 0, 0]} material={M.nozzle}><torusGeometry args={[0.66, 0.07, 12, 64]} /></mesh>
      {[0.6, 1.2].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={M.dark}><torusGeometry args={[1.05 - y * 0.2 + 0.01, 0.025, 6, 64]} /></mesh>
      ))}
      {/* İki turbopompa / two turbopumps */}
      <mesh position={[0.62, 2.7, 0]} material={M.alu}><cylinderGeometry args={[0.17, 0.2, 0.75, 24]} /></mesh>
      <mesh position={[-0.62, 2.7, 0]} material={M.nozzle}><cylinderGeometry args={[0.2, 0.17, 0.7, 24]} /></mesh>
      <mesh position={[0, 3.38, 0]} material={M.alu}><cylinderGeometry args={[0.15, 0.22, 0.18, 24]} /></mesh>
      <mesh position={[0, 3.55, 0]} material={M.dark}><boxGeometry args={[0.3, 0.16, 0.3]} /></mesh>
      {Object.entries(d).map(([k, g]) => <mesh key={k} geometry={g} material={k.startsWith("gg") ? E.soot : M.alu} />)}
    </group>
  );
}

/* =========================================================
   EAP katı yakıtlı itici (çıkış y=0 · gövde 2,2..28,5 · burun ..31,6)
   ========================================================= */
const ER = 1.525;
/** 270°'lik halka dilimi; iç kenar isteğe bağlı yıldız / a 270° annular wedge, optionally with a star-shaped bore */
function grainShape(Ro: number, Ri: number, star: boolean) {
  const s = new THREE.Shape();
  const a0 = 0, a1 = Math.PI * 1.5, n = 64;
  s.moveTo(Math.cos(a0) * Ro, Math.sin(a0) * Ro);
  for (let i = 1; i <= n; i++) { const a = a0 + (a1 - a0) * (i / n); s.lineTo(Math.cos(a) * Ro, Math.sin(a) * Ro); }
  for (let i = n; i >= 0; i--) {
    const a = a0 + (a1 - a0) * (i / n);
    const r = star ? Ri * (1 + 0.55 * Math.max(0, Math.cos(a * 7))) : Ri;
    s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  s.closePath();
  return s;
}
function Grain({ y0, h, star }: { y0: number; h: number; star?: boolean }) {
  const E = X();
  const geo = useMemo(() => new THREE.ExtrudeGeometry(grainShape(ER - 0.06, star ? 0.42 : 0.5, !!star), { depth: h, bevelEnabled: false, curveSegments: 48 }), [h, star]);
  return (
    <group position={[0, y0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh geometry={geo} material={E.propellant} />
    </group>
  );
}

export function EAPModel({ action = false }: { action?: boolean }) {
  const M = mats(), E = X();
  const shell = useFade(M.white, action, 0.08);
  const nozzle = useMemo(() => lathe([[1.42, 0], [1.25, 0.8], [1.0, 1.7], [0.72, 2.4], [0.55, 2.75], [0.62, 3.0]], 64), []);
  return (
    <group>
      <mesh geometry={nozzle} material={M.nozzleDark} />
      <mesh position={[0, 2.6, 0]} material={M.dark}><cylinderGeometry args={[ER * 0.75, 0.7, 0.8, 48]} /></mesh>
      {/* Gövde / casing */}
      <mesh position={[0, 15.35, 0]} material={shell}><cylinderGeometry args={[ER, ER, 26.3, 64, 1, true]} /></mesh>
      <mesh position={[0, 30.05, 0]} material={M.white}><cylinderGeometry args={[0.35, ER, 3.1, 64]} /></mesh>
      <mesh position={[0, 2.3, 0]} material={M.dark}><cylinderGeometry args={[ER + 0.02, ER + 0.02, 0.5, 64, 1, true]} /></mesh>
      {[11.9, 21.9].map((y) => (
        <mesh key={y} position={[0, y, 0]} material={M.alu}><cylinderGeometry args={[ER + 0.02, ER + 0.02, 0.25, 64, 1, true]} /></mesh>
      ))}
      {/* Ayrılma motorları / separation motors */}
      {[0, 90, 180, 270].map((d) => (
        <group key={d}>
          <OnRing a={deg(d + 45)} r={ER} y={27.9}><mesh rotation={[0.3, 0, 0]} material={M.dark}><cylinderGeometry args={[0.1, 0.12, 0.6, 12]} /></mesh></OnRing>
          <OnRing a={deg(d + 45)} r={ER} y={3.4}><mesh rotation={[-0.3, 0, 0]} material={M.dark}><cylinderGeometry args={[0.1, 0.12, 0.6, 12]} /></mesh></OnRing>
        </group>
      ))}
      {/* Yakıt blokları (iç görünüm) / propellant segments (cutaway) */}
      <group visible={action}>
        <Grain y0={3.0} h={8.7} />
        <Grain y0={12.2} h={9.5} />
        <Grain y0={22.2} h={5.4} star />
        <mesh position={[0, 27.85, 0]} material={E.bore}><cylinderGeometry args={[0.25, 0.25, 0.5, 16]} /></mesh>
        <mesh position={[0, 15.3, 0]} material={E.bore}><cylinderGeometry args={[0.38, 0.38, 24.8, 24, 1, true]} /></mesh>
      </group>
    </group>
  );
}

export const MODELS2: Record<string, (p: { action: boolean }) => React.JSX.Element> = {
  dragon: CrewDragonModel,
  "f9-aft": F9AftModel,
  merlin: () => <MerlinModel />,
  "soyuz-sc": SoyuzSCModel,
  rd107: () => <RD107Model />,
  "ariane-fairing": ArianeFairingModel,
  vulcain2: () => <Vulcain2Model />,
  eap: EAPModel
};
