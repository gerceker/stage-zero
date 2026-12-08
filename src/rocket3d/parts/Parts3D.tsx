import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { Component, Hotspot } from "../../data/types";
import { MODELS } from "./models";
import { Human, damp } from "./kit";

type Anchors = React.RefObject<(HTMLButtonElement | null)[]>;

interface Props {
  component: Component;
  action: boolean;
  human: boolean;
  activeHotspot: number | null;
  onHotspot: (i: number) => void;
  labels: string[];
}

/* Kamera: parça değişince yeni çerçeveye yumuşakça geçer; kullanıcı yakınlaştırmasını korur. */
function Framing({ component, action }: { component: Component; action: boolean }) {
  const frame = action && component.actionFrame ? component.actionFrame : component.frame;
  const controls = useThree((s) => s.controls) as OrbitControlsImpl | null;
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const zoom = useRef(1);
  const busy = useRef(false);
  const settle = useRef(0);
  const goal = useRef(new THREE.Vector3(...component.frame.center));

  useEffect(() => {
    zoom.current = 1;
    settle.current = 1.6;
  }, [component]);
  useEffect(() => { goal.current.set(...frame.center); }, [frame]);

  useEffect(() => {
    if (!controls) return;
    const start = () => { busy.current = true; settle.current = 0; };
    const end = () => {
      busy.current = false;
      const fit = frame.radius / Math.sin((camera.fov * Math.PI) / 360);
      zoom.current = Math.min(3, Math.max(0.35, camera.position.distanceTo(controls.target) / fit));
    };
    controls.addEventListener("start", start);
    controls.addEventListener("end", end);
    return () => { controls.removeEventListener("start", start); controls.removeEventListener("end", end); };
  }, [controls, camera, frame]);

  useFrame((_, dt) => {
    if (!controls || busy.current) return;
    const fit = frame.radius / Math.sin((camera.fov * Math.PI) / 360) / Math.min(1, camera.aspect * 1.15);
    const prev = controls.target.clone();
    const rate = settle.current > 0 ? 2.4 : 1.2;
    settle.current = Math.max(0, settle.current - dt);
    controls.target.set(damp(prev.x, goal.current.x, rate, dt), damp(prev.y, goal.current.y, rate, dt), damp(prev.z, goal.current.z, rate, dt));
    camera.position.add(controls.target.clone().sub(prev));
    const off = camera.position.clone().sub(controls.target);
    off.setLength(damp(off.length(), fit * zoom.current, rate, dt));
    camera.position.copy(controls.target).add(off);
  });
  return null;
}

/* Model geçişi: yeni parça hafifçe büyüyerek belirir. */
function Appear({ id, children }: { id: string; children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null!);
  const s = useRef(0.85);
  useEffect(() => { s.current = 0.85; }, [id]);
  useFrame((_, dt) => {
    s.current = damp(s.current, 1, 5, dt);
    g.current.scale.setScalar(s.current);
  });
  return <group ref={g} name="parts-root">{children}</group>;
}

/* Numaralı noktalar Canvas dışındaki bir DOM katmanında durur; konumları her karede 3B'den ekrana izdüşürülür.
   (drei <Html> her nokta için ayrı bir React kökü açıyor ve React 19'da parça değişiminde hata veriyordu.)
   Markers live in a DOM layer outside the Canvas; each frame their 3D positions are projected to screen. */
function Projector({ hotspots, anchors }: { hotspots: Hotspot[]; anchors: Anchors }) {
  const { camera, scene, size } = useThree();
  const v = useRef(new THREE.Vector3());
  const o = useRef(new THREE.Vector3());
  useFrame(() => {
    const root = scene.getObjectByName("parts-root");
    if (!root) return;
    root.updateWorldMatrix(true, true);
    hotspots.forEach((h, i) => {
      const el = anchors.current[i];
      if (!el) return;
      v.current.set(...h.pos);
      let shown = true;
      if (h.follow) {
        const obj = root.getObjectByName(h.follow);
        if (obj) {
          // Grubun dinlenme konumu sıfırdır; kökteki yer değiştirmesini ekle / groups rest at origin: add their displacement
          root.worldToLocal(obj.getWorldPosition(o.current));
          v.current.add(o.current);
          obj.traverseAncestors((a) => { if (!a.visible) shown = false; });
          if (!obj.visible) shown = false;
        }
      }
      root.localToWorld(v.current).project(camera);
      if (v.current.z > 1) shown = false;
      const x = (v.current.x * 0.5 + 0.5) * size.width;
      const y = (-v.current.y * 0.5 + 0.5) * size.height;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      el.style.opacity = shown ? "" : "0";
      el.style.pointerEvents = shown ? "" : "none";
    });
  });
  return null;
}

function Scene({ component, action, human, anchors }: Props & { anchors: Anchors }) {
  const Model = MODELS[component.model];
  const r = component.frame.radius;
  const floor = component.floor ?? 0;
  return (
    <>
      <color attach="background" args={["#0a0f1a"]} />
      <fog attach="fog" args={["#0a0f1a", r * 6, r * 14]} />
      <hemisphereLight args={["#cfe0ff", "#2a2218", 0.5]} />
      <directionalLight position={[8, 12, 10]} intensity={2.6} color="#fff4e2" />
      <directionalLight position={[-10, 4, -6]} intensity={0.7} color="#8fb0ff" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 6, 6]} scale={[12, 4, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#9cc0ff" position={[-8, 2, -4]} scale={[6, 10, 1]} />
        <Lightformer form="ring" intensity={2} color="#ffd9a8" position={[8, 3, -2]} scale={4} />
        <Lightformer form="rect" intensity={0.6} position={[0, -6, 0]} rotation-x={Math.PI / 2} scale={[20, 20, 1]} />
      </Environment>

      <Appear id={component.id}>
        <Model action={action} />
        {human && (
          <group position={[component.human[0], floor, component.human[1]]} rotation={[0, -0.5, 0]}>
            <Human />
          </group>
        )}
      </Appear>
      <Projector hotspots={component.hotspots} anchors={anchors} />
      <ContactShadows position={[0, floor - 0.01, 0]} scale={r * 3.2} blur={2.6} opacity={0.55} far={r * 2} resolution={512} />

      <Framing component={component} action={action} />
      <OrbitControls makeDefault enablePan={false} enableDamping dampingFactor={0.08} autoRotate autoRotateSpeed={0.55}
        minDistance={1.5} maxDistance={120} target={component.frame.center} />
      <EffectComposer multisampling={4}>
        <Bloom mipmapBlur intensity={0.6} luminanceThreshold={0.9} luminanceSmoothing={0.2} />
        <Vignette offset={0.3} darkness={0.5} />
      </EffectComposer>
    </>
  );
}

export default function Parts3D(props: Props) {
  const c = props.component;
  const [cx, cy, cz] = c.frame.center;
  const d = c.frame.radius * 3;
  const anchors = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <>
      <Canvas className="parts-canvas" dpr={[1, 1.75]} camera={{ position: [cx + d * 0.6, cy + d * 0.35, cz + d * 0.75], fov: 35, near: 0.05, far: 1000 }}>
        <Scene {...props} anchors={anchors} />
      </Canvas>
      <div className="hs-layer">
        {c.hotspots.map((h, i) =>
          h.inside && !props.action ? null : (
            <button key={`${c.id}-${i}`} ref={(el) => { anchors.current[i] = el; }} style={{ opacity: 0 }}
              className={`hs${props.activeHotspot === i ? " is-active" : ""}${h.inside ? " is-inside" : ""}`}
              onClick={() => props.onHotspot(i)} aria-label={props.labels[i]}>
              <span>{i + 1}</span>
              {props.activeHotspot === i && <em>{props.labels[i]}</em>}
            </button>
          )
        )}
      </div>
    </>
  );
}
