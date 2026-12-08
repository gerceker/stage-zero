import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { LangSwitch } from "./LangSwitch";

export function Topbar({ sections, onMenu }: { sections: [string, string][]; onMenu: () => void }) {
  const [active, setActive] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [sections]);

  return (
    <header className="topbar">
      <button className="menu-btn" onClick={onMenu} aria-label="Menu">
        <svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
      <nav className="section-nav">
        {sections.map(([id, label]) => (
          <button key={id} className={active === id ? "is-active" : ""} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}>
            {active === id && <motion.span layoutId="nav-bg" className="nav-bg" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span>{label}</span>
          </button>
        ))}
      </nav>
      <LangSwitch className="lang-switch--top" />
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
    </header>
  );
}
