import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, animate, motion } from "motion/react";
import type { Rocket } from "../data/types";
import { useI18n, locStr } from "../i18n";
import { activeIds, computeLayout, remainingSpan } from "../rocket/geometry";
import type { Burst } from "../rocket3d/Flight3D";

const IGNITION_MS = 2600;
/** İlk adımın süresi: ateşleme + yavaş kalkış (~10 s) / first step: ignition + slow liftoff */
const LIFTOFF_MS = IGNITION_MS + 8400;

// 3B sahne ayrı bir parça olarak yüklenir / the 3D scene is code-split
const Flight3D = lazy(() => import("../rocket3d/Flight3D"));

const STEP_MS = 3400;

function AnimatedNumber({ value, decimals = 0, suffix }: { value: number; decimals?: number; suffix: string }) {
  const { num } = useI18n();
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);
  useEffect(() => {
    const c = animate(prev.current, value, {
      duration: 1.4,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (v) => { if (ref.current) ref.current.textContent = `${num(v, decimals)} ${suffix}`; }
    });
    prev.current = value;
    return () => c.stop();
  }, [value, decimals, suffix, num]);
  return <span ref={ref}>{num(value, decimals)} {suffix}</span>;
}

export function FlightProfile({ rocket }: { rocket: Rocket }) {
  const { t, L, lang } = useI18n();
  const steps = rocket.vehicle.flight;
  const layout = useMemo(() => computeLayout(rocket.vehicle.stages), [rocket]);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [launchAt, setLaunchAt] = useState<number | null>(null);
  const [, tick] = useState(0);

  // Kalkış dizisini (yeniden) başlat / (re)start the liftoff sequence
  const goTo = (i: number) => {
    setPlaying(false);
    if (i === 0) setLaunchAt(performance.now());
    else if (launchAt == null) setLaunchAt(performance.now() - LIFTOFF_MS);
    setStep(i);
  };
  const prevStep = useRef(0);

  useEffect(() => {
    if (!playing) return;
    if (step >= steps.length - 1) { setPlaying(false); return; }
    const wait = step === 0 && launchAt != null ? Math.max(800, LIFTOFF_MS - (performance.now() - launchAt)) : STEP_MS;
    const id = setTimeout(() => setStep((s) => s + 1), wait);
    return () => clearTimeout(id);
  }, [playing, step, steps.length, launchAt]);

  // Ateşleme sırasında geri sayım göstergesini yenile / refresh the countdown during ignition
  useEffect(() => {
    if (step !== 0 || launchAt == null) return;
    const id = setInterval(() => {
      tick((n) => n + 1);
      if (performance.now() - launchAt > IGNITION_MS + 400) clearInterval(id);
    }, 100);
    return () => clearInterval(id);
  }, [step, launchAt]);

  const ev = steps[step];
  const dropped = useMemo(() => {
    const d = new Set<string>();
    steps.slice(0, step + 1).forEach((s) => (s.drop || []).forEach((k) => d.add(k)));
    return d;
  }, [step, steps]);

  // İleri gidilen adımda ayrılan parçalar için duman patlaması / separation puffs when stepping forward
  useEffect(() => {
    const forward = step > prevStep.current;
    prevStep.current = step;
    if (!forward || !ev.drop) return;
    const span = remainingSpan(layout, dropped);
    const nb = ev.drop.map((key) => {
      let lo = Infinity, hi = -Infinity, r = 1, side = false;
      layout.stages.forEach((st) => st.segs.forEach((s) => {
        if ((s.part || st.id) !== key) return;
        lo = Math.min(lo, s.y0); hi = Math.max(hi, s.y1);
        r = Math.max(r, s.d / 2 + (st.side ? st.side.offset : 0));
        if (st.side) side = true;
      }));
      // Yan iticiler burun ucundan ayrılır / strap-ons release at their nose
      const y = side ? hi - 1.5 : hi <= span.lo + 0.01 ? hi : lo;
      return { id: `${step}-${key}-${Date.now()}`, y, r };
    });
    setBursts((b) => [...b.slice(-12), ...nb]);
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

  const actives = activeIds(ev.active).map((id) => layout.stages.find((s) => s.id === id)).filter((s) => !!s);
  const sinceLaunch = launchAt == null ? null : performance.now() - launchAt;
  const holding = step === 0 && (sinceLaunch == null || sinceLaunch < IGNITION_MS);
  const clock = step === 0 && sinceLaunch != null && sinceLaunch < IGNITION_MS
    ? `T−0:0${Math.ceil((IGNITION_MS - sinceLaunch) / 1000)}`
    : ev.t;
  const hud = step === 0 && launchAt == null
    ? t.onPad
    : holding
      ? t.ignition
      : actives.length ? actives.map((a) => locStr(a.name, lang)).join(" + ") + (actives.length === 1 ? ` · ${L(actives[0].short)}` : "") : "—";
  const togglePlay = () => {
    if (playing) return setPlaying(false);
    if (step >= steps.length - 1) { setStep(0); setLaunchAt(performance.now()); }
    else if (launchAt == null) setLaunchAt(performance.now());
    setPlaying(true);
  };

  return (
    <div className="flight">
      <div className="flight-stage">
        <Suspense fallback={<div className="fl-loading"><span />{t.loading3d}</div>}>
          <Flight3D layout={layout} step={step} alt={ev.alt} activeId={ev.active} dropped={dropped} bursts={bursts} launchAt={launchAt} />
        </Suspense>
        <div className="fl-hud">
          <span className="fl-hud-dot" data-on={!!ev.active && (step > 0 || launchAt != null)} />
          {hud}
        </div>
        <div className="fl-hint">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9M21 3v6h-6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          {t.dragHint}
        </div>
      </div>

      <div className="flight-panel">
        <div className="fl-readout">
          <div><span className="fl-k">T</span><span className="fl-v">{clock}</span></div>
          <div><span className="fl-k">{t.altitude}</span><span className="fl-v"><AnimatedNumber value={ev.alt} suffix="km" /></span></div>
          <div><span className="fl-k">{t.velocity}</span><span className="fl-v"><AnimatedNumber value={ev.vel} decimals={1} suffix="km/s" /></span></div>
        </div>
        <div className="fl-text">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.25 }}>
              <h3>{L(ev.title)}</h3>
              <p>{L(ev.text)}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="fl-controls">
          <motion.button className="btn" onClick={togglePlay} whileTap={{ scale: 0.95 }}>
            {playing
              ? <svg viewBox="0 0 24 24"><path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" /></svg>
              : <svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z" fill="currentColor" /></svg>}
            {playing ? t.pause : t.play}
          </motion.button>
          <button className="btn btn--ghost" onClick={() => { setPlaying(false); setStep(0); setLaunchAt(null); }}>{t.reset}</button>
        </div>
        <div className="fl-track">
          <input type="range" min={0} max={steps.length - 1} value={step} onChange={(e) => goTo(+e.target.value)} aria-label="flight" />
          <motion.div className="fl-track-fill" animate={{ width: `${(step / (steps.length - 1)) * 100}%` }} transition={{ type: "spring", stiffness: 140, damping: 22 }} />
          {playing && step < steps.length - 1 && (
            <motion.div key={step} className="fl-track-next" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: (step === 0 ? Math.max(800, LIFTOFF_MS - (sinceLaunch ?? 0)) : STEP_MS) / 1000, ease: "linear" }}
              style={{ left: `${(step / (steps.length - 1)) * 100}%`, width: `${100 / (steps.length - 1)}%` }} />
          )}
        </div>
        <ol className="fl-steps">
          {steps.map((s, i) => (
            <li key={i}>
              <button className={i === step ? "is-active" : i < step ? "is-past" : ""} onClick={() => goTo(i)}>
                {i === step && <motion.span layoutId="fl-step-bg" className="fl-step-bg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="fl-step-t">{s.t}</span>
                <span className="fl-step-name">{L(s.title)}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
