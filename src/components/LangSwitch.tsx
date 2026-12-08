import { motion } from "motion/react";
import { useI18n } from "../i18n";
import type { Lang } from "../data/types";

export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useI18n();
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label="Language">
      {(["tr", "en"] as Lang[]).map((l) => (
        <button key={l} className={l === lang ? "is-active" : ""} onClick={() => setLang(l)}>
          {l === lang && <motion.span layoutId={`lang-bg-${className}`} className="lang-bg" transition={{ type: "spring", stiffness: 500, damping: 35 }} />}
          <span>{l.toUpperCase()}</span>
        </button>
      ))}
    </div>
  );
}
