import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Rocket } from "../data/types";
import { useI18n, locStr } from "../i18n";
import { computeLayout, partsOf, sideXs } from "../rocket/geometry";
import { Defs, PartArt } from "../rocket/Parts";

const ID = "se";
const GAP = 3.6;

export function StageExplorer({ rocket }: { rocket: Rocket }) {
  const { t, L, lang, num } = useI18n();
  const layout = useMemo(() => computeLayout(rocket.vehicle.stages), [rocket]);
  const [selected, setSelected] = useState(layout.stages[0].id);
  const [hover, setHover] = useState<string | null>(null);
  const [exploded, setExploded] = useState(false);

  const H = layout.height;
  const Y = (y: number) => H - y;
  const n = layout.stages.length;
  const half = rocket.vehicle.maxDiameter / 2 + 4;
  const right = 38;
  const pad = 11;

  // Yığındaki (yan itici olmayan) aşamaların sırası — patlatılmış görünüm için
  const core = layout.stages.filter((s) => !s.side);
  const nCore = core.length;
  // Patlatılmış görünümde her aşamanın SVG'deki dikey kayması / vertical SVG offset of each stage when exploded
  const offOf = (s: (typeof layout.stages)[number]) => {
    if (!exploded) return 0;
    if (s.side?.count === 1) return -((nCore - 1) / 2) * GAP - GAP * 1.6;
    return s.side ? 0 : -(core.indexOf(s) - (nCore - 1) / 2) * GAP;
  };
  // Küçük roketlerde yazılar orantılı küçülür / labels shrink on shorter rockets so they keep the same on-screen size
  const k = Math.sqrt(Math.min(1, Math.max(H, 60) / 110));

  // Etiket konumları: kaymalar dahil yüksekliğe göre sıralanıp aralanır (dünya koordinatı)
  // label positions in world space, offsets included, sorted by height and spaced so they don't overlap
  const labelY: Record<string, number> = {};
  let last = -Infinity;
  layout.stages.map((st) => ({ st, y: (st.y0 + st.y1) / 2 - offOf(st) })).sort((a, b) => a.y - b.y).forEach(({ st, y }) => {
    let mid = y;
    if (mid < last + 6 * k) mid = last + 6 * k;
    labelY[st.id] = mid + offOf(st);
    last = mid;
  });

  const idx = layout.stages.findIndex((s) => s.id === selected);
  const st = layout.stages[idx];
  const pct = ((st.y1 - st.y0) / H) * 100;
  const focus = hover ?? null;

  return (
    <div className="stage-explorer">
      <div className="stage-viewer">
        <button className="btn btn--ghost explode-btn" onClick={() => setExploded((e) => !e)}>
          <motion.svg viewBox="0 0 24 24" animate={{ rotate: exploded ? 180 : 0 }}>
            <path d="M12 10V3m0 0L9 6m3-3 3 3M12 14v7m0 0-3-3m3 3 3-3" stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
          {exploded ? t.assemble : t.explode}
        </button>

        <svg className="rocket-svg" viewBox={`${-half} ${-pad} ${half + right} ${H + 2 * pad}`} preserveAspectRatio="xMidYMid meet">
          <Defs id={ID} />
          {/* Alttaki aşamalar en son çizilir: üst aşamanın motor çanı alttakinin ara bölümünde gizli kalır
              lower stages are drawn last so an upper stage's engine bell stays hidden inside the interstage */}
          {[...layout.stages].reverse().map((s) => {
            const ci = core.indexOf(s);
            const single = s.side?.count === 1;
            // Kaporta patlatılınca yığının en üstünün de üstüne çıkar / an exploded shroud lifts above the stack
            const off = offOf(s);
            const sideOff = exploded && s.side && !single ? 2.8 : 0;
            const isSel = s.id === selected;
            const isHover = s.id === hover;
            const dim = focus !== null && !isHover && !isSel;
            const mid = (s.y0 + s.y1) / 2;
            const ly = labelY[s.id];
            const maxD = Math.max(...s.segs.map((g) => Math.max(g.d, g.dTop ?? 0)));
            const xs = sideXs(s);
            const x0 = Math.max(...xs) + Math.max(maxD / 2, 0.8) + 0.6 + sideOff;
            const lx = half + 3.5;
            return (
              <motion.g
                key={s.id}
                className={`rs-stage${isSel || isHover ? " is-lit" : ""}`}
                style={{ ["--c" as string]: s.color }}
                initial={false}
                animate={{ y: off, opacity: dim ? 0.35 : 1 }}
                transition={{ y: { type: "spring", stiffness: 120, damping: 16, delay: exploded ? Math.max(ci, 0) * 0.04 : (nCore - ci) * 0.03 }, opacity: { duration: 0.2 } }}
                onMouseEnter={() => setHover(s.id)}
                onMouseLeave={() => setHover(null)}
                onClick={() => setSelected(s.id)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setSelected(s.id)}
                tabIndex={0}
                role="button"
                aria-label={locStr(s.name, lang)}
              >
                {s.side && !single
                  ? xs.map((x) => <rect key={x} x={x - maxD / 2 + (x > 0 ? sideOff : -sideOff)} y={Y(s.y1)} width={maxD} height={s.y1 - s.y0} fill="transparent" />)
                  : <rect x={-half} y={Y(s.y1)} width={half + right} height={s.y1 - s.y0} fill="transparent" />}
                {xs.map((x) => (
                  <motion.g key={x} initial={false} animate={{ x: x + (x > 0 ? sideOff : x < 0 ? -sideOff : 0), opacity: s.shroud && !exploded && !isSel && !isHover ? 0.45 : 1 }} transition={{ type: "spring", stiffness: 120, damping: 16 }}>
                    {partsOf(s).map((p) => (
                      <g key={p.key}>
                        <PartArt segs={p.segs} engines={p.main ? s.engines : undefined} baseY={s.y0} Y={Y} id={ID} />
                      </g>
                    ))}
                  </motion.g>
                ))}
                <g className="rs-label">
                  <motion.polyline
                    points={`${x0},${Y(mid)} ${lx - 2.5},${Y(mid)} ${lx - 1},${Y(ly)} ${lx - 0.3},${Y(ly)}`}
                    fill="none" stroke="var(--c)" strokeWidth={1} vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 + s.index * 0.1 }}
                  />
                  <circle cx={x0} cy={Y(mid)} r={0.45} fill="var(--c)" />
                  <text x={lx} y={Y(ly) - 0.3 * k} className="rs-label-name" style={{ fontSize: 2.7 * k }} fill={isSel ? s.color : undefined}>{locStr(s.name, lang)}</text>
                  <text x={lx} y={Y(ly) + 2.2 * k} className="rs-label-sub" style={{ fontSize: 1.9 * k }}>{L(s.short)}</text>
                </g>
              </motion.g>
            );
          })}
        </svg>
      </div>

      <div className="stage-info">
        <div className="stage-pills">
          {layout.stages.map((s) => (
            <button key={s.id} className={`stage-pill${s.id === selected ? " is-active" : ""}`} style={{ ["--c" as string]: s.color }} onClick={() => setSelected(s.id)}>
              {s.id === selected && <motion.span layoutId="pill-bg" className="stage-pill-bg" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="stage-pill-text">{locStr(s.name, lang)}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={st.id + lang}
            className="stage-card"
            style={{ ["--c" as string]: st.color }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <div className="stage-card-head">
              <span className="stage-no">{L(st.short)}</span>
              <h3>{locStr(st.name, lang)}</h3>
            </div>
            <p>{L(st.summary)}</p>
            <div className="stage-share">
              <div className="stage-share-bar">
                <motion.span initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, ease: "easeOut" }} />
              </div>
              <small>{num(st.y1 - st.y0, 1)} m · {num(pct)}% {t.ofTotal}</small>
            </div>
            <dl className="spec-list">
              {st.specs.map(([k, a, b], i) => (
                <motion.div key={k} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <dt>{(t.spec as Record<string, string>)[k] ?? k}</dt>
                  <dd>{lang === "en" && b != null ? b : a}</dd>
                </motion.div>
              ))}
            </dl>
            <div className="stage-nav">
              <button className="btn btn--ghost" disabled={idx === 0} onClick={() => setSelected(layout.stages[idx - 1].id)}>
                ↓ {idx > 0 ? locStr(layout.stages[idx - 1].name, lang) : ""}
              </button>
              <button className="btn btn--ghost" disabled={idx === n - 1} onClick={() => setSelected(layout.stages[idx + 1].id)}>
                {idx < n - 1 ? locStr(layout.stages[idx + 1].name, lang) : ""} ↑
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
