import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { STRINGS, type Strings } from "./strings";
import type { Lang, LocOrStr } from "./data/types";

interface I18n {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Strings;
  /** Yerelleştirilmiş değer / localised value */
  L: <T>(v: { tr: T; en: T } | T) => T;
  num: (n: number, decimals?: number) => string;
  date: (iso: string) => string;
}

const Ctx = createContext<I18n | null>(null);

function initialLang(): Lang {
  const saved = localStorage.getItem("lang");
  if (saved === "tr" || saved === "en") return saved;
  return navigator.language.toLowerCase().startsWith("tr") ? "tr" : "en";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const setLang = useCallback((l: Lang) => {
    localStorage.setItem("lang", l);
    setLangState(l);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<I18n>(() => {
    const locale = lang === "tr" ? "tr-TR" : "en-US";
    return {
      lang,
      setLang,
      t: STRINGS[lang] as Strings,
      L: (v) =>
        v && typeof v === "object" && !Array.isArray(v) && "tr" in (v as object)
          ? (v as Record<Lang, never>)[lang]
          : (v as never),
      num: (n, d = 0) => n.toLocaleString(locale, { minimumFractionDigits: d, maximumFractionDigits: d }),
      date: (iso) =>
        new Date(iso + "T12:00:00Z").toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    };
  }, [lang, setLang]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useI18n outside provider");
  return c;
}

export const locStr = (v: LocOrStr, lang: Lang) => (typeof v === "string" ? v : v[lang]);
