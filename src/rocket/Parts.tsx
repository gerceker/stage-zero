import type { JSX } from "react";
import type { EngineMount } from "../data/types";
import type { LSeg } from "./geometry";

/* Saturn V çizim parçaları. Koordinatlar metre; SVG y'si aşağı doğru büyür.
   Saturn V drawing primitives. Coordinates in metres; SVG y grows downward. */

export const WHITE = "#eef1f6";
export const BLACK = "#161a22";
const EDGE = { stroke: "#7d8696", strokeWidth: 1, vectorEffect: "non-scaling-stroke" as const };
const f = (n: number) => +n.toFixed(3);
const pts = (p: number[][]) => p.map((q) => q.map(f).join(",")).join(" ");

export function Defs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-shade`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#000" stopOpacity=".38" />
        <stop offset=".3" stopColor="#fff" stopOpacity=".18" />
        <stop offset=".55" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity=".5" />
      </linearGradient>
      <linearGradient id={`${id}-metal`} x1="0" x2="1">
        <stop offset="0" stopColor="#22262e" />
        <stop offset=".35" stopColor="#8a909c" />
        <stop offset="1" stopColor="#1b1e25" />
      </linearGradient>
      <linearGradient id={`${id}-flame`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#fffbe6" />
        <stop offset=".18" stopColor="#ffd27a" />
        <stop offset=".5" stopColor="#ff7a1a" stopOpacity=".85" />
        <stop offset="1" stopColor="#ff3d00" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${id}-vacflame`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset=".2" stopColor="#bfe3ff" stopOpacity=".9" />
        <stop offset=".6" stopColor="#7aa8ff" stopOpacity=".35" />
        <stop offset="1" stopColor="#7aa8ff" stopOpacity="0" />
      </linearGradient>
      <radialGradient id={`${id}-glow`}>
        <stop offset="0" stopColor="#ffcf7a" stopOpacity=".7" />
        <stop offset="1" stopColor="#ff7a1a" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-smoke`}>
        <stop offset="0" stopColor="#f3f1ec" />
        <stop offset=".7" stopColor="#d9d4cb" stopOpacity=".85" />
        <stop offset="1" stopColor="#cfc9bf" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function Flag({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#fff" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} x={x} y={y + (i * 2 * h) / 13} width={w} height={h / 13} fill="#b31942" />
      ))}
      <rect x={x} y={y} width={w * 0.4} height={(h * 7) / 13} fill="#0a3161" />
    </g>
  );
}

function Livery({ s, Y, r }: { s: LSeg; Y: (y: number) => number; r: number }) {
  const bot = Y(s.y0), top = Y(s.y1), h = bot - top;
  const line = (yy: number) => <line x1={-r} x2={r} y1={yy} y2={yy} stroke="#9aa3b2" strokeWidth={1} vectorEffect="non-scaling-stroke" />;
  switch (s.livery) {
    case "sic":
      return (
        <g>
          <rect x={-r * 0.32} y={bot - 9} width={r * 0.55} height={9} fill={BLACK} />
          {[-0.62, 0.62].map((k) => (
            <text key={k} x={r * k} y={bot - 6.6} textAnchor="middle" fontSize={1.9} fontWeight={700} fill="#b31942" fontFamily="Inter, sans-serif">
              {["U", "S", "A"].map((c, i) => <tspan key={c} x={r * k} dy={i ? 2 : 0}>{c}</tspan>)}
            </text>
          ))}
          <rect x={-r * 0.35} y={top} width={r * 0.5} height={4.6} fill={BLACK} />
          <rect x={r * 0.78} y={top} width={r * 0.22} height={4.6} fill={BLACK} />
          {line(top + 4.6)}
          <Flag x={-1.1} y={top + 6.2} w={2.2} h={1.2} />
          <text x={0} y={top + 15.5} transform={`rotate(90 0 ${f(top + 15.5)})`} textAnchor="middle" dominantBaseline="central" fontSize={1.75} fontWeight={700} letterSpacing={0.25} fill={BLACK} fontFamily="Inter, sans-serif">UNITED STATES</text>
        </g>
      );
    case "interstage":
      return (
        <g>
          <rect x={-r} y={top} width={2 * r} height={h} fill="#dfe3ea" />
          {[1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1={-r + (2 * r * i) / 6} x2={-r + (2 * r * i) / 6} y1={top} y2={bot} stroke="#b9c0cc" strokeWidth={1} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
      );
    case "sii":
      return line(top + 1.2);
    case "sivb":
      return <rect x={-r} y={top + 1.6} width={2 * r} height={1.6} fill={BLACK} />;
    case "iu":
      return (
        <g>
          <rect x={-r} y={top} width={2 * r} height={h} fill="#c7ccd6" />
          {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-r + 0.5 + i * 0.85} y={top + 0.25} width={0.4} height={0.4} fill="#6b7280" />)}
        </g>
      );
    case "sm":
      return <rect x={-r} y={top} width={2 * r} height={h} fill="#dfe3ea" />;
    default:
      return null;
  }
}

function Body({ s, Y, id }: { s: LSeg; Y: (y: number) => number; id: string }) {
  const bot = Y(s.y0), top = Y(s.y1);
  const d0 = s.d, d1 = s.dTop ?? s.d;
  const p = [[-d0 / 2, bot], [d0 / 2, bot], [d1 / 2, top], [-d1 / 2, top]];
  // m metre yükseklikteki yarıçap / radius at height m above the segment base
  const rAt = (m: number) => d0 / 2 + (d1 / 2 - d0 / 2) * (m / s.h);
  let extra: JSX.Element | null = null;
  if (d0 === d1) extra = <Livery s={s} Y={Y} r={d0 / 2} />;
  else if (s.livery === "sivb-aft") {
    const tf = 0.25, bf = 0.85, xAt = (k: number) => -(d0 / 2 + (d1 / 2 - d0 / 2) * k);
    extra = <polygon points={pts([[xAt(bf), bot - (bot - top) * bf], [xAt(tf), bot - (bot - top) * tf], [xAt(tf) + 1.6, bot - (bot - top) * tf], [xAt(bf) + 1.6, bot - (bot - top) * bf]])} fill={BLACK} />;
  }
  if (s.decor === "lattice") {
    // Açık kafes ara bölüm (Soyuz) / open truss interstage
    const n = 6, red = "#3a3f49";
    const lines: JSX.Element[] = [];
    for (let i = 0; i < n; i++) {
      const xa = -d0 / 2 + (d0 * i) / n, xb = -d0 / 2 + (d0 * (i + 1)) / n;
      const ta = -d1 / 2 + (d1 * i) / n, tb = -d1 / 2 + (d1 * (i + 1)) / n;
      lines.push(<path key={i} d={`M${f(xa)},${f(bot)} L${f(tb)},${f(top)} M${f(xb)},${f(bot)} L${f(ta)},${f(top)}`} stroke={red} strokeWidth={0.12} fill="none" />);
    }
    return (
      <g>
        <line x1={-d0 / 2} x2={d0 / 2} y1={bot} y2={bot} stroke={red} strokeWidth={0.18} />
        <line x1={-d1 / 2} x2={d1 / 2} y1={top} y2={top} stroke={red} strokeWidth={0.18} />
        {lines}
      </g>
    );
  }
  return (
    <g>
      <polygon points={pts(p)} fill={s.color ?? WHITE} {...EDGE} />
      {(s.bands || []).map(([m0, m1, c], i) => (
        <polygon key={i} points={pts([[-rAt(m0), Y(s.y0 + m0)], [rAt(m0), Y(s.y0 + m0)], [rAt(m1), Y(s.y0 + m1)], [-rAt(m1), Y(s.y0 + m1)]])} fill={c} />
      ))}
      {extra}
      {s.decor === "f9-legs" && [-1, 1].map((k) => (
        <polygon key={k} points={pts([[k * d0 / 2, bot - 0.4], [k * (d0 / 2 + 0.22), bot - 0.4], [k * (d0 / 2 + 0.22), bot - 9.2], [k * d0 / 2, bot - 9.6]])} fill="#20242c" />
      ))}
      {s.decor === "grid-fins" && [-1, 1].map((k) => (
        <rect key={k} x={k > 0 ? d1 / 2 : -d1 / 2 - 1.1} y={top + 0.5} width={1.1} height={1.3} fill="#4b515c" {...EDGE} />
      ))}
      <polygon points={pts(p)} fill={`url(#${id}-shade)`} pointerEvents="none" />
    </g>
  );
}

export function Bell({ x, top, bottom, w, id }: { x: number; top: number; bottom: number; w: number; id: string }) {
  const tw = w * 0.28;
  const d = `M${f(x - tw)},${f(top)} C${f(x - tw * 1.3)},${f(top + (bottom - top) * 0.4)} ${f(x - w / 2)},${f(bottom - (bottom - top) * 0.3)} ${f(x - w / 2)},${f(bottom)} L${f(x + w / 2)},${f(bottom)} C${f(x + w / 2)},${f(bottom - (bottom - top) * 0.3)} ${f(x + tw * 1.3)},${f(top + (bottom - top) * 0.4)} ${f(x + tw)},${f(top)} Z`;
  return <path d={d} fill={`url(#${id}-metal)`} {...EDGE} />;
}

function Engines({ s, Y, id }: { s: LSeg; Y: (y: number) => number; id: string }) {
  const bot = Y(s.y0), top = Y(s.y1), r = s.d / 2, h = bot - top - 1.4;
  const xs = (s.count ?? 1) >= 5 ? [-3.1, 0, 3.1] : [0];
  return (
    <g>
      <rect x={-r} y={top} width={2 * r} height={h} fill={WHITE} {...EDGE} />
      <rect x={-r * 0.32} y={top} width={r * 0.55} height={h} fill={BLACK} />
      <rect x={-r} y={top} width={2 * r} height={h} fill={`url(#${id}-shade)`} pointerEvents="none" />
      {xs.map((x) => <Bell key={x} x={x} top={bot - 1.6} bottom={bot + 0.4} w={s.bell ?? 3} id={id} />)}
      {[-1, 1].map((sg) => {
        const fx = (v: number) => sg * v;
        const fairing = pts([[fx(r - 0.1), bot - 1.0], [fx(r + 1.3), bot - 1.2], [fx(r + 1.1), bot - 6.5], [fx(r - 0.1), bot - 9.0]]);
        return (
          <g key={sg}>
            <polygon points={fairing} fill={WHITE} {...EDGE} />
            <polygon points={pts([[fx(r + 1.1), bot - 0.6], [fx(r + 3.0), bot - 0.2], [fx(r + 3.0), bot - 2.2], [fx(r + 1.15), bot - 5.8]])} fill={WHITE} {...EDGE} />
            <polygon points={fairing} fill={`url(#${id}-shade)`} pointerEvents="none" />
          </g>
        );
      })}
    </g>
  );
}

/* Kule bacakları alttaki burun konisinin içine doğru uzanır; alt aşamalar üstte çizildiği için
   bacaklar koninin yüzeyinden çıkıyormuş gibi görünür ve kule havada asılı kalmaz.
   The tower legs reach down into the nose cone below. Lower stages are drawn on top, so the legs
   appear to emerge from the cone's surface instead of floating above its tip. */
export const TOWER_SINK = 1.2, TOWER_FOOT = 0.9;

function Tower({ s, Y, id }: { s: LSeg; Y: (y: number) => number; id: string }) {
  const bot = Y(s.y0), top = Y(s.y1), red = "#c8553d";
  if (s.decor === "sas") {
    // Soyuz SAS: kafes yok, gövde doğrudan kaporta ucuna oturur / no truss, the body sits right on the fairing tip
    const w = 0.32, nz = bot - (s.y1 - s.y0) * 0.55, nose = top + 1.1;
    return (
      <g>
        <polygon points={pts([[-0.5, bot], [0.5, bot], [w, bot - 0.5], [-w, bot - 0.5]])} fill={WHITE} {...EDGE} />
        <rect x={-w} y={nose} width={w * 2} height={bot - 0.5 - nose} fill={WHITE} {...EDGE} />
        <rect x={-w} y={nose} width={w * 2} height={bot - 0.5 - nose} fill={`url(#${id}-shade)`} pointerEvents="none" />
        <rect x={-w} y={nz - 0.25} width={w * 2} height={0.5} fill="#5b6270" />
        {[-1, 1].map((k) => <polygon key={k} points={pts([[k * w, nz - 0.2], [k * (w + 0.22), nz + 0.35], [k * w, nz + 0.25]])} fill={BLACK} />)}
        <polygon points={pts([[-w, nose], [w, nose], [0.08, top + 0.1], [-0.08, top + 0.1]])} fill={WHITE} {...EDGE} />
        <rect x={-0.03} y={top - 0.4} width={0.06} height={0.5} fill={BLACK} />
      </g>
    );
  }
  const foot = bot + TOWER_SINK, lt = bot - 2.8, mt = lt - 4.8, x0 = TOWER_FOOT, x1 = 0.35;
  const at = (y: number) => x0 + ((foot - y) / (foot - lt)) * (x1 - x0);
  return (
    <g>
      <path d={`M${-x0},${f(foot)} L${-x1},${f(lt)} M${x0},${f(foot)} L${x1},${f(lt)} M${-x0},${f(foot)} L${x1},${f(lt)} M${x0},${f(foot)} L${-x1},${f(lt)} M${-f(at(bot - 1.2))},${f(bot - 1.2)} L${f(at(bot - 1.2))},${f(bot - 1.2)}`} stroke={red} strokeWidth={0.14} fill="none" />
      <polygon points={pts([[-0.42, lt + 0.3], [0.42, lt + 0.3], [0.33, lt], [-0.33, lt]])} fill="#4a505c" />
      <rect x={-0.33} y={mt} width={0.66} height={lt - mt} fill={WHITE} {...EDGE} />
      <rect x={-0.33} y={mt} width={0.66} height={lt - mt} fill={`url(#${id}-shade)`} pointerEvents="none" />
      <polygon points={pts([[-0.33, mt], [0.33, mt], [0.12, top + 0.25], [-0.12, top + 0.25]])} fill={BLACK} />
      <circle cx={0} cy={top + 0.2} r={0.2} fill={BLACK} />
    </g>
  );
}

export function SegmentArt({ s, Y, id }: { s: LSeg; Y: (y: number) => number; id: string }) {
  if (s.shape === "engines") return <Engines s={s} Y={Y} id={id} />;
  if (s.shape === "tower") return <Tower s={s} Y={Y} id={id} />;
  return <Body s={s} Y={Y} id={id} />;
}

/** Gövdeye takılı motorlar (ör. S-II'nin J-2'leri). */
export function MountedEngines({ m, baseY, Y, id }: { m: EngineMount; baseY: number; Y: (y: number) => number; id: string }) {
  const top = Y(baseY + m.at), bottom = Y(baseY + m.at - m.length);
  return (
    <g>
      {m.xs.map((x) => <Bell key={x} x={x} top={top} bottom={bottom} w={m.bell} id={id} />)}
    </g>
  );
}

/** Bir parçanın tüm çizimi (motorlar altta, gövde üstte). */
export function PartArt({ segs, engines, baseY, Y, id }: { segs: LSeg[]; engines?: EngineMount; baseY: number; Y: (y: number) => number; id: string }) {
  return (
    <>
      {engines && <MountedEngines m={engines} baseY={baseY} Y={Y} id={id} />}
      {segs.slice().reverse().map((s, i) => <SegmentArt key={i} s={s} Y={Y} id={id} />)}
    </>
  );
}
