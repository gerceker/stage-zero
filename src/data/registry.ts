/* Ülke ve kurum kayıtları — yeni roket eklerken burayı genişletin.
   Country & agency registry — extend this when adding new rockets. */
import type { Loc } from "./types";

export const REGISTRY: {
  countries: Record<string, { name: Loc; flag: string }>;
  agencies: Record<string, { name: string; full: Loc; logo: string | null }>;
} = {
  countries: {
    us: { name: { tr: "Amerika Birleşik Devletleri", en: "United States" }, flag: "assets/logos/flag-us.svg" },
    su: { name: { tr: "Sovyetler Birliği / Rusya", en: "Soviet Union / Russia" }, flag: "assets/logos/flag-su.svg" },
    eu: { name: { tr: "Avrupa", en: "Europe" }, flag: "assets/logos/flag-eu.svg" }
  },
  agencies: {
    nasa:     { name: "NASA", full: { tr: "ABD Ulusal Havacılık ve Uzay Dairesi", en: "National Aeronautics and Space Administration" }, logo: "assets/logos/nasa.svg" },
    spacex:   { name: "SpaceX", full: { tr: "Space Exploration Technologies", en: "Space Exploration Technologies" }, logo: "assets/logos/spacex-mark.svg" },
    roscosmos:{ name: "OKB-1 / Roscosmos", full: { tr: "Sovyet / Rus uzay programı", en: "Soviet / Russian space programme" }, logo: "assets/logos/roscosmos.svg" },
    esa:      { name: "ESA", full: { tr: "Avrupa Uzay Ajansı", en: "European Space Agency" }, logo: "assets/logos/esa.svg" }
  }
};

/* Kenar çubuğundaki roket listesi. `ready: false` olanlar "Yakında" olarak görünür.
   Sidebar rocket list. Entries with `ready: false` show as "Coming soon". */
export const ROCKET_INDEX: { id: string; name: string; country: string; agency: string; years: string; ready: boolean }[] = [
  { id: "saturn-v", name: "Saturn V", country: "us", agency: "nasa", years: "1967–1973", ready: true },
  { id: "falcon-9", name: "Falcon 9", country: "us", agency: "spacex", years: "2010–", ready: true },
  { id: "soyuz",    name: "Soyuz",    country: "su", agency: "roscosmos", years: "1966–", ready: true },
  { id: "ariane-5", name: "Ariane 5", country: "eu", agency: "esa", years: "1996–2023", ready: true }
];

import saturnV from "./saturn-v";
import falcon9 from "./falcon-9";
import soyuz from "./soyuz";
import ariane5 from "./ariane-5";
import type { Rocket } from "./types";

export const ROCKETS: Record<string, Rocket> = Object.fromEntries([saturnV, falcon9, soyuz, ariane5].map((r) => [r.id, r]));
