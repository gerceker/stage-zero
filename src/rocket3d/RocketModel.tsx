import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { TOWER_FOOT, TOWER_SINK } from "../rocket/Parts";
import { useFrame } from "@react-three/fiber";
import type { EngineMount } from "../data/types";
import { activeIds, flameSource, partsOf, sidePositions, type Layout, type LSeg } from "../rocket/geometry";
import { liveryTexture } from "./materials";

/* Roketin 3B modeli. Koordinatlar metre; y yukarı, roket tabanı y=0'da.
   3D rocket model. Units are metres; y is up, rocket base at y=0. */

const WHITE = new THREE.Color("#eef1f6");
const metal = new THREE.MeshStandardMaterial({ color: "#3d424c", metalness: 0.85, roughness: 0.35, side: THREE.DoubleSide });
const darkMetal = new THREE.MeshStandardMaterial({ color: "#23262d", metalness: 0.6, roughness: 0.6 });
const whiteMat = new THREE.MeshStandardMaterial({ color: WHITE, roughness: 0.55, metalness: 0.05 });
const redMat = new THREE.MeshStandardMaterial({ color: "#b8452f", roughness: 0.6 });
const blackMat = new THREE.MeshStandardMaterial({ color: "#15181f", roughness: 0.6 });

/** Yandan görünüşteki motor x'lerinden 3B yerleşim.
    `count` verilmişse: tek sayı → merkez + halka, çift sayı → yalnız halka (ör. Falcon 9: 1 + 8).
    Verilmemişse eski kural: 3+ motor → merkez + 4 köşe (45°).
    3D layout from side-view xs. With `count`: odd → centre + ring, even → ring only. */
export function enginePositions(xs: number[], count?: number): [number, number][] {
  const r = Math.max(0, ...xs.map(Math.abs));
  if (count != null) {
    if (count <= 1 || r === 0) return [[0, 0]];
    const ring = count % 2 ? count - 1 : count;
    const out: [number, number][] = count % 2 ? [[0, 0]] : [];
    const a0 = ring === 4 ? Math.PI / 4 : 0;
    for (let k = 0; k < ring; k++) {
      const a = a0 + (k * 2 * Math.PI) / ring;
      out.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return out;
  }
  if (xs.length < 3) return [[0, 0]];
  const out: [number, number][] = [[0, 0]];
  for (let k = 0; k < 4; k++) {
    const a = Math.PI / 4 + (k * Math.PI) / 2;
    out.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  return out;
}

export interface Nozzle { x: number; y: number; z: number; r: number }
export interface Engines3D { nozzles: Nozzle[]; exitY: number; vacuum: boolean }

/** Çalışan aşama(lar)ın tüm nozulları — yan iticiler dahil / every nozzle of the firing stage(s), boosters included */
export function enginesFor(layout: Layout, active: string | string[] | null): Engines3D | null {
  const nozzles: Nozzle[] = [];
  let vacuum = true;
  for (const id of activeIds(active)) {
    const st = layout.stages.find((s) => s.id === id);
    if (!st) continue;
    const src = flameSource(st);
    if (!src) continue;
    const isFirst = st.segs.some((s) => s.shape === "engines");
    // Kalkışta yanan aşama atmosferde yanar / anything firing from the pad burns in air
    if (isFirst || st.y0 < 1 || st.side) vacuum = false;
    const r = isFirst ? 1.55 : src.bell / 2;
    const pos = enginePositions(src.xs, st.engines?.count);
    for (const [sx, sz] of sidePositions(st)) for (const [x, z] of pos) nozzles.push({ x: sx + x, y: src.y, z: sz + z, r });
  }
  if (!nozzles.length) return null;
  return { nozzles, exitY: Math.min(...nozzles.map((n) => n.y)), vacuum };
}

/* ---------- motor çanı / engine bell ---------- */
const bellCache = new Map<string, THREE.LatheGeometry>();
function bellGeometry(exitR: number, len: number) {
  const key = `${exitR}-${len}`;
  if (!bellCache.has(key)) {
    const throat = exitR * 0.32;
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      pts.push(new THREE.Vector2(throat + (exitR - throat) * Math.pow(t, 0.62), -len * t));
    }
    bellCache.set(key, new THREE.LatheGeometry(pts, 40));
  }
  return bellCache.get(key)!;
}

function Bells({ pos, topY, len, exitR }: { pos: [number, number][]; topY: number; len: number; exitR: number }) {
  return (
    <>
      {pos.map(([x, z], i) => (
        <group key={i} position={[x, topY, z]}>
          <mesh geometry={bellGeometry(exitR, len)} material={metal} castShadow />
          <mesh position={[0, 0.25, 0]} material={darkMetal}>
            <cylinderGeometry args={[exitR * 0.36, exitR * 0.4, 0.6, 16]} />
          </mesh>
        </group>
      ))}
    </>
  );
}

/* ---------- gövde parçası / body segment ---------- */
function BodySeg({ s }: { s: LSeg }) {
  const rB = s.d / 2, rT = (s.dTop ?? s.d) / 2;
  const tex = useMemo(() => liveryTexture(s.livery, s.h, s.d, s.color, s.bands), [s.livery, s.h, s.d, s.color, s.bands]);
  const mat = useMemo(
    () => (tex ? new THREE.MeshStandardMaterial({ map: tex, roughness: s.livery === "sm" ? 0.35 : 0.55, metalness: s.livery === "sm" ? 0.35 : 0.05 }) : whiteMat),
    [tex, s.livery]
  );
  return (
    <group>
      <mesh position={[0, (s.y0 + s.y1) / 2, 0]} material={mat} castShadow receiveShadow>
        <cylinderGeometry args={[rT, rB, s.h, 72, 1, false]} />
      </mesh>
      {s.decor === "f9-legs" && <F9Legs s={s} />}
      {s.decor === "grid-fins" && <GridFins s={s} />}
    </group>
  );
}

/* ---------- Falcon 9 iniş bacakları (katlı) / folded landing legs ---------- */
function F9Legs({ s }: { s: LSeg }) {
  const r = s.d / 2;
  return (
    <>
      {[0, 1, 2, 3].map((k) => (
        <group key={k} rotation={[0, Math.PI / 4 + (k * Math.PI) / 2, 0]}>
          <mesh position={[r + 0.12, s.y0 + 5.0, 0]} rotation={[0, 0, -0.012]} material={blackMat} castShadow>
            <boxGeometry args={[0.22, 9.6, 1.0]} />
          </mesh>
          <mesh position={[r + 0.1, s.y0 + 0.5, 0]} material={darkMetal}><boxGeometry args={[0.3, 0.6, 1.3]} /></mesh>
        </group>
      ))}
    </>
  );
}

/* ---------- ızgara kanatçıklar / grid fins ---------- */
function GridFins({ s }: { s: LSeg }) {
  const r = (s.dTop ?? s.d) / 2;
  return (
    <>
      {[0, 1, 2, 3].map((k) => (
        <group key={k} rotation={[0, (k * Math.PI) / 2, 0]}>
          <mesh position={[r + 0.6, s.y1 - 1.3, 0]} material={darkMetal} castShadow>
            <boxGeometry args={[1.1, 1.4, 0.18]} />
          </mesh>
        </group>
      ))}
    </>
  );
}

/* ---------- açık kafes ara bölüm (Soyuz) / open truss interstage ---------- */
function Lattice({ s }: { s: LSeg }) {
  const rB = s.d / 2, rT = (s.dTop ?? s.d) / 2, n = 12;
  const struts = useMemo(() => {
    const out: { mid: THREE.Vector3; q: THREE.Quaternion; len: number }[] = [];
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2;
      const pairs: [number, number][] = [[a0, a1], [a1, a0]];
      for (const [ab, at] of pairs) {
        const from = new THREE.Vector3(Math.cos(ab) * rB, s.y0, Math.sin(ab) * rB);
        const to = new THREE.Vector3(Math.cos(at) * rT, s.y1, Math.sin(at) * rT);
        out.push({ mid: from.clone().add(to).multiplyScalar(0.5), q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize()), len: from.distanceTo(to) });
      }
    }
    return out;
  }, [rB, rT, s.y0, s.y1]);
  return (
    <group>
      {struts.map((t, i) => (
        <mesh key={i} position={t.mid} quaternion={t.q} material={darkMetal}><cylinderGeometry args={[0.04, 0.04, t.len, 5]} /></mesh>
      ))}
      <mesh position={[0, s.y0 + 0.06, 0]} rotation={[Math.PI / 2, 0, 0]} material={darkMetal}><torusGeometry args={[rB, 0.06, 6, 40]} /></mesh>
      <mesh position={[0, s.y1 - 0.06, 0]} rotation={[Math.PI / 2, 0, 0]} material={darkMetal}><torusGeometry args={[rT, 0.06, 6, 40]} /></mesh>
    </group>
  );
}

/* ---------- S-IC kuyruk bölümü: motorlar, kaportalar, kanatçıklar ---------- */
const finShape = (() => {
  const sh = new THREE.Shape();
  sh.moveTo(0, 0.6); sh.lineTo(2.0, 0.2); sh.lineTo(2.0, 2.2); sh.lineTo(0.05, 5.8); sh.closePath();
  return sh;
})();

function ThrustSection({ s }: { s: LSeg }) {
  const r = s.d / 2;
  const tex = useMemo(() => liveryTexture("sic-base", s.h - 1.4, s.d), [s.h, s.d]);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: tex!, roughness: 0.55 }), [tex]);
  const pos = enginePositions([-3.1, 0, 3.1]);
  return (
    <group>
      <mesh position={[0, s.y0 + 1.4 + (s.h - 1.4) / 2, 0]} material={mat} castShadow>
        <cylinderGeometry args={[r, r, s.h - 1.4, 72]} />
      </mesh>
      <mesh position={[0, s.y0 + 1.35, 0]} material={darkMetal}>
        <cylinderGeometry args={[r * 0.98, r * 0.98, 0.15, 48]} />
      </mesh>
      <Bells pos={pos} topY={s.y0 + 2.6} len={3.0} exitR={1.55} />
      {[0, 1, 2, 3].map((k) => {
        const a = Math.PI / 4 + (k * Math.PI) / 2;
        return (
          <group key={k} rotation={[0, -a, 0]}>
            {/* kaporta / engine fairing */}
            <mesh position={[r + 0.35, s.y0 + 4.6, 0]} material={whiteMat} castShadow>
              <cylinderGeometry args={[0.25, 1.35, 8, 24, 1]} />
            </mesh>
            {/* kanatçık / fin */}
            <mesh position={[r + 1.0, s.y0, -0.15]} material={blackMat} castShadow>
              <extrudeGeometry args={[finShape, { depth: 0.3, bevelEnabled: false }]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/* ---------- kaçış kulesi / launch escape tower ---------- */
function Tower({ s }: { s: LSeg }) {
  if (s.decor === "sas") {
    // Soyuz SAS: kafessiz, kaporta ucuna oturan gövde / Soyuz SAS: no truss, body seated on the fairing tip
    const h = s.y1 - s.y0, nz = s.y0 + h * 0.55;
    return (
      <group>
        <mesh position={[0, s.y0 + 0.25, 0]} material={whiteMat}><cylinderGeometry args={[0.32, 0.5, 0.5, 24]} /></mesh>
        <mesh position={[0, (s.y0 + 0.5 + s.y1 - 1.1) / 2, 0]} material={whiteMat} castShadow><cylinderGeometry args={[0.32, 0.32, h - 1.6, 24]} /></mesh>
        <mesh position={[0, nz, 0]} material={metal}><cylinderGeometry args={[0.33, 0.33, 0.5, 24]} /></mesh>
        {Array.from({ length: 6 }, (_, i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.sin(a) * 0.38, nz - 0.05, Math.cos(a) * 0.38]} rotation={[Math.cos(a) * 0.6, 0, -Math.sin(a) * 0.6]} material={blackMat}>
              <cylinderGeometry args={[0.06, 0.11, 0.3, 10]} />
            </mesh>
          );
        })}
        <mesh position={[0, s.y1 - 0.55, 0]} material={whiteMat}><cylinderGeometry args={[0.08, 0.32, 1.1, 24]} /></mesh>
        <mesh position={[0, s.y1 + 0.1, 0]} material={blackMat}><cylinderGeometry args={[0.025, 0.025, 0.4, 6]} /></mesh>
      </group>
    );
  }
  // Bacaklar alttaki koninin içine uzanır, koni yüzeyinden çıkar / legs reach into the cone below and emerge from its surface
  const foot = s.y0 - TOWER_SINK, lt = s.y0 + 2.8, mt = lt + 4.8;
  const k0 = TOWER_FOOT / Math.SQRT2, k1 = 0.35 / Math.SQRT2;
  const legs: [number, number][] = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
  const half = (y: number) => k0 + ((y - foot) / (lt - foot)) * (k1 - k0);
  return (
    <group>
      {legs.map(([x, z], i) => {
        const from = new THREE.Vector3(x * k0, foot, z * k0), to = new THREE.Vector3(x * k1, lt, z * k1);
        const mid = from.clone().add(to).multiplyScalar(0.5);
        const len = from.distanceTo(to);
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize());
        return (
          <mesh key={i} position={mid} quaternion={q} material={redMat}>
            <cylinderGeometry args={[0.07, 0.07, len, 6]} />
          </mesh>
        );
      })}
      {[0.9, 1.9].map((h) => (
        <mesh key={h} position={[0, s.y0 + h, 0]} rotation={[Math.PI / 2, 0, Math.PI / 4]} material={redMat}>
          <torusGeometry args={[half(s.y0 + h) * Math.SQRT2, 0.05, 6, 4]} />
        </mesh>
      ))}
      <mesh position={[0, lt + 0.15, 0]} material={metal}><cylinderGeometry args={[0.33, 0.45, 0.3, 16]} /></mesh>
      <mesh position={[0, (lt + mt) / 2, 0]} material={whiteMat} castShadow><cylinderGeometry args={[0.33, 0.33, mt - lt, 24]} /></mesh>
      <mesh position={[0, (mt + s.y1) / 2 - 0.1, 0]} material={blackMat}><cylinderGeometry args={[0.1, 0.33, s.y1 - mt - 0.2, 24]} /></mesh>
      <mesh position={[0, s.y1 - 0.15, 0]} material={blackMat}><sphereGeometry args={[0.18, 12, 12]} /></mesh>
    </group>
  );
}

function SegMesh({ s }: { s: LSeg }) {
  if (s.shape === "engines") return <ThrustSection s={s} />;
  if (s.shape === "tower") return <Tower s={s} />;
  if (s.decor === "lattice") return <Lattice s={s} />;
  return <BodySeg s={s} />;
}

function MountedBells({ m, baseY }: { m: EngineMount; baseY: number }) {
  return <Bells pos={enginePositions(m.xs, m.count)} topY={baseY + m.at} len={m.length} exitR={m.bell / 2} />;
}

/* ---------- düşebilen parça / droppable part ---------- */
function Part({ segs, engines, baseY, dropped, spin, at = [0, 0] }: { segs: LSeg[]; engines?: EngineMount; baseY: number; dropped: boolean; spin: number; at?: [number, number] }) {
  const outer = useRef<THREE.Group>(null!);
  const fall = useRef<number | null>(null);
  const cy = (Math.min(...segs.map((s) => s.y0)) + Math.max(...segs.map((s) => s.y1))) / 2;
  const [ax, az] = at;
  const side = ax !== 0 || az !== 0;
  const out = side ? Math.hypot(ax, az) : 1;

  useEffect(() => {
    const g = outer.current;
    if (dropped) {
      fall.current = performance.now() / 1000;
    } else {
      fall.current = null;
      g.position.set(ax, cy, az);
      g.rotation.set(0, 0, 0);
      g.visible = true;
    }
  }, [dropped, cy, ax, az]);

  useFrame(() => {
    const t0 = fall.current;
    if (t0 == null) return;
    const g = outer.current;
    const t = performance.now() / 1000 - t0;
    if (side) {
      // Yan itici: dışa doğru açılarak geride kalır ve takla atar (Soyuz'da "Korolev haçı")
      // strap-on: peels outward, falls behind and tumbles
      const ux = ax / out, uz = az / out;
      const push = 2.2 * t + 0.6 * t * t;
      g.position.set(ax + ux * push, cy - (1.5 * t + 0.5 * 7 * t * t), az + uz * push);
      g.rotation.set(uz * 0.12 * t * t, 0, -ux * 0.12 * t * t);
    } else {
      // Roket ivmelenirken ayrılan parça geride kalır / the spent part falls behind the accelerating rocket
      g.position.set(spin * 0.9 * t, cy - (1.5 * t + 0.5 * 7 * t * t), spin * 0.4 * t);
      g.rotation.set(spin * 0.05 * t * t, 0, spin * 0.09 * t * t);
    }
    g.visible = t < 8;
  });

  return (
    <group ref={outer} position={[ax, cy, az]}>
      <group position={[0, -cy, 0]}>
        {engines && <MountedBells m={engines} baseY={baseY} />}
        {segs.map((s, i) => <SegMesh key={i} s={s} />)}
      </group>
    </group>
  );
}

export function RocketModel({ layout, dropped }: { layout: Layout; dropped: Set<string> }) {
  return (
    <group>
      {layout.stages.map((st) =>
        sidePositions(st).map((at, si) =>
          partsOf(st).map((p, pi) => (
            <Part key={`${p.key}-${si}`} segs={p.segs} engines={p.main ? st.engines : undefined} baseY={st.y0} dropped={dropped.has(p.key)}
              spin={(st.index + pi) % 2 ? 1 : -1} at={st.side ? at : undefined} />
          ))
        )
      )}
    </group>
  );
}
