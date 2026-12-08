import { motion } from "motion/react";

/* StageZero logosu: "0" halkasının içinden geçen, aşamaları ayrılmış bir roket.
   Roket halkanın üstünden önde geçer; alevi halkanın alt kenarının arkasında kalır.
   StageZero mark: a rocket with separated stages rising through a "0" ring.
   The rocket crosses in front of the ring's top, while its flame passes behind the ring's lower edge. */

export const LOGO_PATHS = {
  upper: "M24 2.5C27.2 5.2 27.6 8.8 27.6 12V19.4H20.4V12C20.4 8.8 20.8 5.2 24 2.5Z",
  lower: "M20.4 21.4H27.6V32H20.4Z",
  fins: "M20.4 25.5 16.6 30.6V34.2L20.4 32ZM27.6 25.5 31.4 30.6V34.2L27.6 32Z",
  nozzle: "M21.7 32H26.3L27.1 34.6H20.9Z",
  flame: "M21.3 34.6Q24 47.5 26.7 34.6Z"
};

export function Logo({ className, animate = true }: { className?: string; animate?: boolean }) {
  const knock = { stroke: "var(--logo-bg, #0c111d)", strokeWidth: 2.2, paintOrder: "stroke" as const, strokeLinejoin: "round" as const };
  return (
    <motion.svg className={className} viewBox="0 0 48 48" aria-hidden="true" initial="rest" whileHover="hover" animate="rest">
      <defs>
        <linearGradient id="sz-ring" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7bdff2" />
          <stop offset="0.55" stopColor="#9ab8ff" />
          <stop offset="1" stopColor="#ff8a3d" />
        </linearGradient>
        <linearGradient id="sz-flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.35" stopColor="#ffd166" />
          <stop offset="1" stopColor="#ff8a3d" stopOpacity="0" />
        </linearGradient>
      </defs>

      <motion.g variants={{ rest: { y: 0 }, hover: { y: -2.5 } }} transition={{ type: "spring", stiffness: 300, damping: 15 }}>
        {/* Alev, halkanın arkasında / flame, behind the ring */}
        <motion.path
          d={LOGO_PATHS.flame} fill="url(#sz-flame)"
          style={{ originY: 0, originX: "50%" }}
          animate={animate ? { scaleY: [1, 1.25, 0.95, 1.15, 1] } : undefined}
          transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.g>

      {/* "0" halkası / the zero ring */}
      <ellipse cx="24" cy="24" rx="14" ry="18.5" fill="none" stroke="url(#sz-ring)" strokeWidth="4.6" />

      <motion.g variants={{ rest: { y: 0 }, hover: { y: -2.5 } }} transition={{ type: "spring", stiffness: 300, damping: 15 }}>
        {/* Alt aşama / lower stage */}
        <path d={LOGO_PATHS.fins} fill="#ff8a3d" {...knock} />
        <path d={LOGO_PATHS.lower} fill="#e7ecf5" {...knock} />
        <path d={LOGO_PATHS.nozzle} fill="#5b6478" {...knock} strokeWidth={1.4} />
        {/* Üst aşama: ayrılma boşluğu "aşama"yı anlatır / upper stage: the separation gap stands for "stage" */}
        <motion.g variants={{ rest: { y: 0 }, hover: { y: -1.6 } }} transition={{ type: "spring", stiffness: 260, damping: 14 }}>
          <path d={LOGO_PATHS.upper} fill="#e7ecf5" {...knock} />
          <circle cx="24" cy="12.2" r="1.7" fill="#0c111d" />
          <circle cx="24" cy="12.2" r="0.9" fill="#7bdff2" />
        </motion.g>
      </motion.g>
    </motion.svg>
  );
}

/** "Stage" + vurgulu "Zero" / wordmark with an accented "Zero" */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={className}>
      Stage<span className="wm-zero">Zero</span>
    </span>
  );
}
