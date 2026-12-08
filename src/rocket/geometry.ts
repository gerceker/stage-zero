import type { EngineMount, Segment, Stage } from "../data/types";

export interface LSeg extends Segment { y0: number; y1: number }
export interface LStage extends Stage { segs: LSeg[]; y0: number; y1: number; index: number }
export interface Layout { stages: LStage[]; height: number }

/** Motor çanının en alt noktası (aşama tabanına göre) / lowest point of a stage's mounted engines */
const hang = (m?: EngineMount) => (m ? Math.min(0, m.at - m.length) : 0);

/** Aşamaları alttan üste dizer (metre). Yan iticiler (`side`) yığını yükseltmez, kendi tabanından başlar.
    Gövdeden aşağı sarkan motorlar varsa her şey yukarı kaydırılır ki en alt nokta y=0 olsun.
    Stacks stages bottom-up (metres). Strap-on stages (`side`) sit beside the core and don't add height.
    If engines hang below a body, everything is lifted so the lowest point is at y=0. */
export function computeLayout(stages: Stage[]): Layout {
  let y = 0;
  const raw = stages.map((st, index) => {
    let yy = st.side ? st.side.base ?? 0 : y;
    const segs = st.segments.map((sg) => {
      const s = { ...sg, y0: yy, y1: yy + sg.h };
      yy += sg.h;
      return s;
    });
    if (!st.side) y = yy;
    return { ...st, segs, y0: segs[0].y0, y1: segs[segs.length - 1].y1, index };
  });
  const lift = -Math.min(0, ...raw.map((st) => st.y0 + hang(st.engines)));
  const out = lift
    ? raw.map((st) => ({ ...st, y0: st.y0 + lift, y1: st.y1 + lift, segs: st.segs.map((s) => ({ ...s, y0: s.y0 + lift, y1: s.y1 + lift })) }))
    : raw;
  return { stages: out, height: Math.max(...out.map((s) => s.y1)) };
}

/** Bir aşamanın ayrı düşebilen parçaları; ana parça önce çizilir. */
export function partsOf(st: LStage) {
  const map = new Map<string, LSeg[]>();
  map.set(st.id, []);
  st.segs.forEach((s) => {
    const k = s.part || st.id;
    if (!map.has(k)) map.set(k, []);
    map.get(k)!.push(s);
  });
  return [...map.entries()].map(([key, segs]) => ({ key, segs, main: key === st.id }));
}

/** Yan iticilerin yandan görünüşteki x konumları (iki tane görünür) / side-view x positions of strap-ons */
export function sideXs(st: Stage): number[] {
  return st.side && st.side.count > 1 ? [-st.side.offset, st.side.offset] : [0];
}

/** Yan iticilerin 3B konumları (x, z) / 3D positions of strap-ons around the core */
export function sidePositions(st: Stage): [number, number][] {
  if (!st.side || st.side.count === 1) return [[0, 0]];
  const { count, offset } = st.side;
  // 2 itici: sağ/sol; 4 itici: 45° çaprazlar — yandan bakınca ikisi kenarda görünür
  const a0 = count === 2 ? 0 : Math.PI / 4;
  return Array.from({ length: count }, (_, k) => {
    const a = a0 + (k * 2 * Math.PI) / count;
    return [Math.cos(a) * offset, Math.sin(a) * offset];
  });
}

export interface FlameSource { xs: number[]; y: number; bell: number }

/** Bir aşamanın motor çıkışları (alevin çıktığı yer). */
export function flameSource(st: LStage): FlameSource | null {
  if (st.engines) {
    return { xs: st.engines.xs, y: st.y0 + st.engines.at - st.engines.length, bell: st.engines.bell };
  }
  const e = st.segs.find((s) => s.shape === "engines");
  if (e) return { xs: e.count! >= 5 ? [-3.1, 0, 3.1] : [0], y: e.y0 - 0.4, bell: e.bell || 3 };
  return null;
}

/** Düşmemiş parçaların kapladığı aralık. */
export function remainingSpan(layout: Layout, dropped: Set<string>) {
  let lo = Infinity, hi = -Infinity;
  layout.stages.forEach((st) => {
    const key0 = st.id;
    st.segs.forEach((s) => {
      if (dropped.has(s.part || key0)) return;
      lo = Math.min(lo, s.y0);
      hi = Math.max(hi, s.y1);
    });
    if (st.engines && !dropped.has(key0)) lo = Math.min(lo, st.y0 + st.engines.at - st.engines.length);
  });
  return { lo, hi };
}

/** Bir parçanın üst kenarı — ayrılma düzlemi. */
export function partTop(layout: Layout, key: string) {
  for (const st of layout.stages) {
    const segs = st.segs.filter((s) => (s.part || st.id) === key);
    if (segs.length) return Math.max(...segs.map((s) => s.y1));
  }
  return 0;
}

/** Aşama kimlik(ler)i listesi / normalise active stage id(s) */
export const activeIds = (a: string | string[] | null): string[] => (a == null ? [] : Array.isArray(a) ? a : [a]);
