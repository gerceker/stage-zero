import { useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

/* Parça modelleri için ortak malzemeler ve yardımcılar.
   Shared materials and helpers for the component models. */

export const damp = (cur: number, target: number, rate: number, dt: number) => cur + (target - cur) * (1 - Math.exp(-rate * dt));

function crinkleTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    const g = 90 + Math.random() * 90;
    ctx.fillStyle = `rgb(${g},${g},${g})`;
    ctx.beginPath();
    const x = Math.random() * 256, y = Math.random() * 256, r = 4 + Math.random() * 18;
    ctx.moveTo(x, y);
    for (let k = 0; k < 5; k++) ctx.lineTo(x + (Math.random() - 0.5) * r * 2, y + (Math.random() - 0.5) * r * 2);
    ctx.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 2);
  return t;
}

function tubeTexture() {
  const c = document.createElement("canvas");
  c.width = 1024; c.height = 8;
  const ctx = c.getContext("2d")!;
  for (let i = 0; i < 178; i++) {
    const x = (i / 178) * 1024, w = 1024 / 178;
    const g = ctx.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, "#3a3d42"); g.addColorStop(0.45, "#c9ccd2"); g.addColorStop(1, "#2c2f34");
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, w, 8);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

let _mats: ReturnType<typeof build> | null = null;
function build() {
  const crinkle = crinkleTexture();
  return {
    white: new THREE.MeshStandardMaterial({ color: "#eef1f5", roughness: 0.55, metalness: 0.05 }),
    paintWhite: new THREE.MeshStandardMaterial({ color: "#f2f4f7", roughness: 0.6, side: THREE.DoubleSide }),
    mylar: new THREE.MeshStandardMaterial({ color: "#dfe4ea", roughness: 0.18, metalness: 0.95 }),
    alu: new THREE.MeshStandardMaterial({ color: "#c3c9d1", roughness: 0.32, metalness: 0.8 }),
    smSkin: new THREE.MeshStandardMaterial({ color: "#dde2e8", roughness: 0.38, metalness: 0.45 }),
    radiator: new THREE.MeshStandardMaterial({ color: "#f7f8fa", roughness: 0.85, metalness: 0 }),
    dark: new THREE.MeshStandardMaterial({ color: "#22252b", roughness: 0.6, metalness: 0.3 }),
    black: new THREE.MeshStandardMaterial({ color: "#141518", roughness: 0.7, bumpMap: crinkle, bumpScale: 0.6 }),
    nozzle: new THREE.MeshStandardMaterial({ color: "#4b5059", roughness: 0.4, metalness: 0.85, side: THREE.DoubleSide }),
    nozzleDark: new THREE.MeshStandardMaterial({ color: "#2b2d31", roughness: 0.55, metalness: 0.6, side: THREE.DoubleSide }),
    tubes: new THREE.MeshStandardMaterial({ map: tubeTexture(), roughness: 0.35, metalness: 0.85, side: THREE.DoubleSide }),
    glass: new THREE.MeshStandardMaterial({ color: "#0b1622", roughness: 0.05, metalness: 0.7 }),
    heat: new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.95 }),
    gold: new THREE.MeshStandardMaterial({ color: "#d4a033", roughness: 0.34, metalness: 1, bumpMap: crinkle, bumpScale: 1.2, side: THREE.DoubleSide }),
    lmGrey: new THREE.MeshStandardMaterial({ color: "#a2a7ae", roughness: 0.45, metalness: 0.55 }),
    lmDark: new THREE.MeshStandardMaterial({ color: "#2a2c30", roughness: 0.6, metalness: 0.3, bumpMap: crinkle, bumpScale: 0.5 }),
    tank: new THREE.MeshStandardMaterial({ color: "#9aa2ad", roughness: 0.3, metalness: 0.85 }),
    tankWarm: new THREE.MeshStandardMaterial({ color: "#b59a74", roughness: 0.35, metalness: 0.7 }),
    cryo: new THREE.MeshStandardMaterial({ color: "#e6e0d2", roughness: 0.5, metalness: 0.2 }),
    o2: new THREE.MeshStandardMaterial({ color: "#7fb2ff", roughness: 0.4, metalness: 0.3, emissive: "#173a75", emissiveIntensity: 0.6 }),
    couch: new THREE.MeshStandardMaterial({ color: "#d9d2bf", roughness: 0.9 }),
    panel: new THREE.MeshStandardMaterial({ color: "#3b3f46", roughness: 0.7 }),
    red: new THREE.MeshStandardMaterial({ color: "#b4402a", roughness: 0.6 }),
    green: new THREE.MeshStandardMaterial({ color: "#5f7d4f", roughness: 0.6 }),
    suit: new THREE.MeshStandardMaterial({ color: "#ece8de", roughness: 0.85 }),
    visor: new THREE.MeshStandardMaterial({ color: "#c58a1c", roughness: 0.1, metalness: 1 }),
    led: new THREE.MeshBasicMaterial({ color: "#9cffb0", toneMapped: false }),
    ledAmber: new THREE.MeshBasicMaterial({ color: "#ffcf6a", toneMapped: false })
  };
}
export function mats() { return (_mats ||= build()); }

/** Saydamlaşabilen kopya malzeme (iç görünüm için) / a fading copy of a material for cutaways */
export function useFade(base: THREE.Material, on: boolean, min = 0.12) {
  const m = useMemo(() => {
    const c = base.clone();
    c.transparent = true;
    return c;
  }, [base]);
  useFrame((_, dt) => {
    m.opacity = damp(m.opacity, on ? min : 1, 4, dt);
    m.depthWrite = m.opacity > 0.9;
  });
  return m;
}

/** İki nokta arasında çubuk / rod between two points */
export function Rod({ a, b, r = 0.05, material }: { a: THREE.Vector3Tuple; b: THREE.Vector3Tuple; r?: number; material: THREE.Material }) {
  const { pos, quat, len } = useMemo(() => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
    const dir = B.clone().sub(A);
    return {
      pos: A.clone().add(B).multiplyScalar(0.5),
      quat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()),
      len: dir.length()
    };
  }, [a[0], a[1], a[2], b[0], b[1], b[2]]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <mesh position={pos} quaternion={quat} material={material}>
      <cylinderGeometry args={[r, r, len, 8]} />
    </mesh>
  );
}

/** Roket çanı (torna yüzeyi) — üstü y=0'da, aşağı uzanır / bell with top at y=0, extending down */
export function Bell({ exitR, len, throat = exitR * 0.3, material, position }: { exitR: number; len: number; throat?: number; material: THREE.Material; position?: THREE.Vector3Tuple }) {
  const geo = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      pts.push(new THREE.Vector2(throat + (exitR - throat) * Math.pow(t, 0.6), -len * t));
    }
    return new THREE.LatheGeometry(pts, 48);
  }, [exitR, len, throat]);
  return <mesh geometry={geo} material={material} position={position} />;
}

/** Açı a (+z'den +x'e) ve yarıçap r'de, yüzeye dik yönlendirilmiş grup / group placed on a surface at angle a */
export function OnRing({ a, r, y, tilt = 0, children }: { a: number; r: number; y: number; tilt?: number; children: React.ReactNode }) {
  return (
    <group rotation={[0, a, 0]}>
      <group position={[0, y, r]} rotation={[-tilt, 0, 0]}>{children}</group>
    </group>
  );
}

/** Polar → kartezyen (açı +z'den +x'e) / polar to cartesian (angle from +z toward +x) */
export const polar = (a: number, r: number, y: number): THREE.Vector3Tuple => [Math.sin(a) * r, y, Math.cos(a) * r];

/** RCS itici dörtlüsü / RCS thruster quad */
export function RcsQuad({ scale = 1, material }: { scale?: number; material?: THREE.Material }) {
  const M = mats();
  const m = material ?? M.alu;
  return (
    <group scale={scale}>
      <mesh material={m}><boxGeometry args={[0.36, 0.5, 0.26]} /></mesh>
      {[[0, 0.38, 0, 0], [0, -0.38, 0, Math.PI], [0.3, 0, 0, -Math.PI / 2], [-0.3, 0, 0, Math.PI / 2]].map(([x, y, z, rz], i) => (
        <mesh key={i} position={[x, y, z + 0.02]} rotation={[0, 0, rz]} material={M.nozzleDark}>
          <cylinderGeometry args={[0.05, 0.09, 0.22, 12, 1, true]} />
        </mesh>
      ))}
    </group>
  );
}

/** Ölçek için astronot figürü (1,8 m) / astronaut figure for scale (1.8 m) */
export function Human() {
  const M = mats();
  return (
    <group>
      {[-0.11, 0.11].map((x) => (
        <mesh key={x} position={[x, 0.42, 0]} material={M.suit}><capsuleGeometry args={[0.085, 0.7, 4, 12]} /></mesh>
      ))}
      <mesh position={[0, 1.12, 0]} material={M.suit}><capsuleGeometry args={[0.2, 0.42, 4, 16]} /></mesh>
      <mesh position={[0, 1.13, -0.22]} material={M.suit}><boxGeometry args={[0.42, 0.55, 0.2]} /></mesh>
      {[-0.29, 0.29].map((x) => (
        <mesh key={x} position={[x, 1.08, 0]} rotation={[0, 0, x > 0 ? 0.12 : -0.12]} material={M.suit}><capsuleGeometry args={[0.07, 0.52, 4, 12]} /></mesh>
      ))}
      <mesh position={[0, 1.62, 0]} material={M.suit}><sphereGeometry args={[0.17, 24, 16]} /></mesh>
      <mesh position={[0, 1.63, 0.06]} material={M.visor}><sphereGeometry args={[0.135, 24, 16, Math.PI / 2 - 1.1, 2.2, 0.9, 1.3]} /></mesh>
    </group>
  );
}
