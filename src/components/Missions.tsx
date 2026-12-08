import { AnimatePresence, motion } from "motion/react";
import type { Mission, Rocket } from "../data/types";
import { useI18n } from "../i18n";
import { MOON_ICON, STAR_ICON, Avatar } from "./icons";

export type MFilter = "all" | "key" | "landing" | "crewed" | "uncrewed" | "failure";

export function missionMatches(m: Mission, f: MFilter) {
  switch (f) {
    case "key": return !!m.key;
    case "landing": return m.type === "landing";
    case "crewed": return !!m.crew;
    case "uncrewed": return !m.crew;
    case "failure": return m.outcome !== "success";
    default: return true;
  }
}

/** Bu roket için anlamlı süzgeçler / filters that make sense for this rocket */
export function filtersFor(ms: Mission[]): MFilter[] {
  const out: MFilter[] = ["all", "key"];
  if (ms.some((m) => m.type === "landing")) out.push("landing");
  if (ms.some((m) => m.crew) && ms.some((m) => !m.crew)) out.push("crewed", "uncrewed");
  if (ms.filter((m) => m.outcome !== "success").length > 1) out.push("failure");
  return out;
}

const shortName = (m: Mission) => m.short ?? m.name.replace("Apollo ", "").replace("Skylab 1", "SL");

interface Props {
  rocket: Rocket;
  filter: MFilter;
  setFilter: (f: MFilter) => void;
  mission: string;
  setMission: (id: string) => void;
  person: string | null;
  togglePerson: (id: string) => void;
  personMissions: Set<string> | null;
}

export function Timeline({ rocket, filter, setFilter, mission, setMission, personMissions }: Props) {
  const { t, date } = useI18n();
  const ms = rocket.missions;
  const years = ms.map((m) => +m.date.slice(0, 4));
  const y0 = Math.min(...years), y1 = Math.max(...years) + 1;
  const t0 = Date.UTC(y0, 0, 1), t1 = Date.UTC(y1, 0, 1);
  const pos = (iso: string) => ((Date.parse(iso) - t0) / (t1 - t0)) * 100;
  const yearList = Array.from({ length: y1 - y0 + 1 }, (_, i) => y0 + i);

  return (
    <>
      <div className="chips">
        {filtersFor(ms).map((f) => (
          <button key={f} className={`chip${f === filter ? " is-active" : ""}`} onClick={() => setFilter(f)}>
            {f === filter && <motion.span layoutId="m-chip" className="chip-bg" transition={{ type: "spring", stiffness: 450, damping: 34 }} />}
            <span>{t.filter[f]}</span>
          </button>
        ))}
      </div>
      <div className="timeline-wrap">
        <div className="timeline">
          <motion.div className="tl-axis" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} />
          {yearList.map((y) => <span key={y} className="tl-year" style={{ left: `${pos(`${y}-01-01`)}%` }}>{y < y1 ? y : ""}</span>)}
          {ms.map((m, i) => {
            const lane = i % 2 ? "down" : "up";
            const dim = !missionMatches(m, filter) || (personMissions && !personMissions.has(m.id));
            const active = m.id === mission;
            return (
              <motion.button
                key={m.id}
                className={`tl-dot tl-${lane} type-${m.type}${m.outcome !== "success" ? " is-fail" : ""}${m.key ? " is-key" : ""}${active ? " is-active" : ""}${personMissions?.has(m.id) ? " is-person" : ""}`}
                style={{ left: `${pos(m.date)}%` }}
                title={`${m.name} · ${date(m.date)}`}
                onClick={() => setMission(m.id)}
                initial={{ opacity: 0, y: lane === "up" ? 20 : -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.06, type: "spring", stiffness: 200, damping: 18 }}
              >
                <motion.span className="tl-stem" animate={{ opacity: dim ? 0.1 : 0.5 }} />
                <motion.span className="tl-node" animate={{ opacity: dim ? 0.2 : 1, scale: active ? 1.15 : 1 }} whileHover={{ scale: 1.2 }} transition={{ type: "spring", stiffness: 400, damping: 20 }}>
                  {shortName(m)}
                  {m.key && <i className="tl-star">{STAR_ICON}</i>}
                  {active && <motion.span layoutId="tl-ring" className="tl-ring" transition={{ type: "spring", stiffness: 300, damping: 28 }} />}
                </motion.span>
                <span className="tl-name">{m.name}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
      <div className="legend">
        {[...new Set(ms.map((m) => m.type))].map((k) => <span key={k}><i className={`dot-${k}`} />{t.type[k]}</span>)}
        <span><i className="legend-star">{STAR_ICON}</i>{t.keyMission}</span>
      </div>
    </>
  );
}

export function MissionCard({ rocket, filter, mission, setMission, person, togglePerson }: Props) {
  const { t, L, date } = useI18n();
  const ms = rocket.missions;
  const m = ms.find((x) => x.id === mission) ?? ms[0];
  const list = ms.filter((x) => missionMatches(x, filter));
  const li = list.indexOf(m);
  const prev = list[li - 1], next = list[li + 1];

  return (
    <div className="mission-card">
      <div className="mc-media">
        <AnimatePresence initial={false}>
          <motion.div key={m.id} className="mc-media-inner" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            {m.image ? <img src={m.image} alt={m.name} /> : <div className="mc-media--empty"><span>{m.name}</span></div>}
            {m.imageCredit && <small className="mc-credit">{m.imageCredit}</small>}
          </motion.div>
        </AnimatePresence>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={m.id} className="mc-body" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
          <div className="mc-tags">
            <span className={`tag type-${m.type}`}>{t.type[m.type]}</span>
            <span className={`tag tag--${m.outcome}`}>{t.outcome[m.outcome]}</span>
            {m.key && <span className="tag tag--key">{STAR_ICON}{t.keyMission}</span>}
          </div>
          <h3>{m.name}</h3>
          <dl className="mc-meta">
            <div><dt>{t.launchDate}</dt><dd>{date(m.date)}</dd></div>
            {m.serial && <div><dt>{t.serial}</dt><dd className="mono">{m.serial}</dd></div>}
            {m.craft && <div><dt>{t.craft}</dt><dd>{m.craft}</dd></div>}
            {m.site && <div><dt>{t.site}</dt><dd>{L(m.site)}</dd></div>}
          </dl>
          <p className="mc-summary">{L(m.summary)}</p>
          {m.crew ? (
            <ul className="mc-crew">
              {m.crew.map(([pid, role, walked], i) => (
                <motion.li key={pid} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.07 }}>
                  <button className={person === pid ? "is-active" : ""} onClick={() => togglePerson(pid)}>
                    <Avatar id={pid} name={rocket.people[pid]} />
                    <span>
                      <strong>{rocket.people[pid]}</strong>
                      <small>{t.roles[role]}{walked && <> · <span className="moon">{MOON_ICON}{t.moonwalker}</span></>}</small>
                    </span>
                  </button>
                </motion.li>
              ))}
            </ul>
          ) : <p className="mc-uncrewed">{t.uncrewedNote}</p>}
          <h4>{t.highlights}</h4>
          <ul className="mc-highlights">
            {L(m.highlights).map((h, i) => (
              <motion.li key={h} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.06 }}>{h}</motion.li>
            ))}
          </ul>
          <div className="mc-nav">
            <button className="btn btn--ghost" disabled={!prev} onClick={() => prev && setMission(prev.id)}>← {prev ? prev.name : t.prev}</button>
            <button className="btn btn--ghost" disabled={!next} onClick={() => next && setMission(next.id)}>{next ? next.name : t.next} →</button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
