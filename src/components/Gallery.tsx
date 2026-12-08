import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Rocket } from "../data/types";
import { useI18n } from "../i18n";

export function Gallery({ rocket }: { rocket: Rocket }) {
  const { L, t } = useI18n();
  const items = rocket.gallery;
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(0);

  const go = useCallback((d: number) => {
    setDir(d);
    setOpen((o) => (o === null ? o : (o + d + items.length) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (open === null) return;
    document.body.classList.add("no-scroll");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.classList.remove("no-scroll"); };
  }, [open, go]);

  return (
    <>
      <div className="gallery">
        {items.map((g, i) => (
          <motion.button key={g.src} className="g-item" onClick={() => { setDir(0); setOpen(i); }}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}>
            <motion.img layoutId={`g-${i}`} src={g.src} alt={L(g.caption)} loading="lazy" />
            <span>{L(g.caption)}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <button className="lb-close" aria-label={t.close} onClick={() => setOpen(null)}>×</button>
            <button className="lb-nav" aria-label={t.prev} onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
            <figure onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="popLayout" custom={dir} initial={false}>
                <motion.img
                  key={open}
                  layoutId={dir === 0 ? `g-${open}` : undefined}
                  src={items[open].src}
                  alt={L(items[open].caption)}
                  initial={dir === 0 ? false : { opacity: 0, x: dir * 80 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -dir * 80 }}
                  transition={{ type: "spring", stiffness: 260, damping: 30 }}
                />
              </AnimatePresence>
              <motion.figcaption key={`c-${open}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                <span>{L(items[open].caption)}</span>
                <small>{items[open].credit} · {open + 1} / {items.length}</small>
              </motion.figcaption>
            </figure>
            <button className="lb-nav" aria-label={t.next} onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Trivia({ rocket }: { rocket: Rocket }) {
  const { L, t } = useI18n();
  const [i, setI] = useState(0);
  const tr = rocket.trivia;
  return (
    <div className="trivia">
      <div className="trivia-head">
        <motion.span className="trivia-icon" key={i} initial={{ rotate: -90, scale: 0.6 }} animate={{ rotate: 0, scale: 1 }}>?</motion.span>
        <h3>{t.triviaTitle}</h3>
        <span className="trivia-count">{(i % tr.length) + 1} / {tr.length}</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.p key={i} initial={{ opacity: 0, y: 12, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -12, filter: "blur(4px)" }} transition={{ duration: 0.35 }}>
          {L(tr[i % tr.length])}
        </motion.p>
      </AnimatePresence>
      <button className="btn btn--ghost" onClick={() => setI((x) => x + 1)}>{t.next} →</button>
    </div>
  );
}
