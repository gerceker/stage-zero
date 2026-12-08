import { Suspense, lazy, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Rocket } from "../data/types";
import { useI18n } from "../i18n";

const Parts3D = lazy(() => import("../rocket3d/parts/Parts3D"));

export function PartsExplorer({ rocket }: { rocket: Rocket }) {
  const { t, L, lang } = useI18n();
  const list = rocket.components;
  const [id, setId] = useState(list[0].id);
  const [action, setAction] = useState(false);
  const [human, setHuman] = useState(false);
  const [hot, setHot] = useState<number | null>(null);
  const c = list.find((x) => x.id === id)!;

  const pick = (next: string) => {
    if (next === id) return;
    setId(next);
    setAction(false);
    setHot(null);
  };
  const choose = (i: number) => {
    if (c.hotspots[i].inside && !action) setAction(true);
    setHot((h) => (h === i ? null : i));
  };

  return (
    <div className="parts">
      <div className="parts-viewer">
        <Suspense fallback={<div className="fl-loading"><span />{t.loading3d}</div>}>
          <Parts3D component={c} action={action} human={human} activeHotspot={hot} onHotspot={choose} labels={c.hotspots.map((h) => L(h.label))} />
        </Suspense>
        <div className="parts-toolbar">
          {c.action && (
            <button className={`tool${action ? " is-on" : ""}`} onClick={() => setAction((a) => !a)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="3" fill="currentColor" /></svg>
              {L(c.action)}
            </button>
          )}
          <button className={`tool${human ? " is-on" : ""}`} onClick={() => setHuman((h) => !h)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.5" r="2.5" fill="currentColor" /><path d="M8 9h8l-1 6h-1.5l-.5 7h-2l-.5-7H9z" fill="currentColor" /></svg>
            {t.humanScale}
          </button>
        </div>
        <div className="fl-hint">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9M21 3v6h-6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          {t.dragHint}
        </div>
      </div>

      <div className="parts-info">
        <div className="parts-picker">
          {list.map((p) => (
            <button key={p.id} className={`pp${p.id === id ? " is-active" : ""}`} onClick={() => pick(p.id)}>
              {p.id === id && <motion.span layoutId="pp-bg" className="pp-bg" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <strong>{L(p.name)}</strong>
              <small>{L(p.short)}</small>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={c.id + lang} className="parts-card" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
            <span className="stage-no">{L(c.short)}</span>
            <h3>{L(c.name)}</h3>
            <p>{L(c.summary)}</p>
            <dl className="spec-list">
              {c.specs.map(([k, a, b]) => (
                <div key={k}><dt>{(t.spec as Record<string, string>)[k] ?? k}</dt><dd>{lang === "en" && b != null ? b : a}</dd></div>
              ))}
            </dl>
            <h4>{t.hotspots}</h4>
            <ol className="hs-list">
              {c.hotspots.map((h, i) => (
                <li key={i} className={hot === i ? "is-open" : ""}>
                  <button onClick={() => choose(i)}>
                    <span className="hs-n">{i + 1}</span>
                    <span className="hs-label">{L(h.label)}</span>
                    {h.inside && <span className="hs-tag">{t.insideOnly}</span>}
                  </button>
                  <AnimatePresence initial={false}>
                    {hot === i && (
                      <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                        {L(h.text)}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ol>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
