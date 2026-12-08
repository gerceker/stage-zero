import type { ReactNode } from "react";
import { motion } from "motion/react";

/** Görünüme girince yumuşakça beliren bölüm. / Fades a block in when it scrolls into view. */
export function Reveal({ children, className, id, as = "section", delay = 0 }: { children: ReactNode; className?: string; id?: string; as?: "section" | "div"; delay?: number }) {
  const C = as === "section" ? motion.section : motion.div;
  return (
    <C id={id} className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </C>
  );
}

export function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="section-head">
      <h2 className="section-title">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  );
}
