import { useEffect, useRef } from "react";
import { animate, motion, useInView, useScroll, useTransform } from "motion/react";
import type { Rocket } from "../data/types";
import { REGISTRY, ROCKET_INDEX } from "../data/registry";
import { useI18n } from "../i18n";
import { AgencyLogo } from "./Sidebar";

function CountUp({ value, decimals = 0, start }: { value: number; decimals?: number; start: boolean }) {
  const { num } = useI18n();
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!start) return;
    const c = animate(0, value, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => ref.current && (ref.current.textContent = num(v, decimals)) });
    return () => c.stop();
  }, [start, value, decimals, num]);
  return <span ref={ref}>{num(start ? value : 0, decimals)}</span>;
}

export function Hero({ rocket }: { rocket: Rocket }) {
  const { L } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const statsIn = useInView(statsRef, { once: true, amount: 0.4 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const country = REGISTRY.countries[rocket.country];
  const agency = REGISTRY.agencies[rocket.agency];
  const ms = rocket.missions.map((m) => +m.date.slice(0, 4));
  const span = ROCKET_INDEX.find((r) => r.id === rocket.id)?.years ?? `${Math.min(...ms)}–${Math.max(...ms)}`;
  const years = span.endsWith("–") ? `${span.slice(0, -1)} – ${L({ tr: "günümüz", en: "present" })}` : span.replace("–", " – ");

  const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } } };

  return (
    <section className="hero" id="sec-overview" ref={ref}>
      <motion.div className="hero-bg" style={{ backgroundImage: `url(${rocket.heroImage})`, backgroundPosition: rocket.heroPosition, y: bgY }}
        initial={{ scale: 1.12, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }} />
      <motion.div className="hero-inner" style={{ y: textY, opacity: fade }} initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } }}>
        <motion.div className="hero-badges" variants={item}>
          <span className="badge"><img src={country.flag} alt="" />{L(country.name)}</span>
          <span className="badge" title={L(agency.full)}><AgencyLogo agency={rocket.agency} className="badge-logo" />{agency.name}</span>
          <span className="badge badge--mono">{years}</span>
        </motion.div>
        <motion.h1 variants={item}>{rocket.name}</motion.h1>
        <motion.p className="tagline" variants={item}>{L(rocket.tagline)}</motion.p>
      </motion.div>

      <motion.div className="stats" ref={statsRef} initial="hidden" animate={statsIn ? "show" : "hidden"} variants={{ show: { transition: { staggerChildren: 0.07 } } }}>
        {rocket.stats.map((s) => (
          <motion.div className="stat" key={s.key} variants={item}>
            <div className="stat-value"><CountUp value={s.value} decimals={s.decimals} start={statsIn} /><small>{s.unit}</small></div>
            <div className="stat-label">{L(s.label)}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
