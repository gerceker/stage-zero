import { AnimatePresence, motion } from "motion/react";
import type { Mission, Rocket } from "../data/types";
import { useI18n } from "../i18n";
import { Avatar, MOON_ICON } from "./icons";

export type CFilter = "all" | "walkers" | "twice";

export interface Person { id: string; name: string; walked: boolean; flights: { mission: Mission; role: string; walked: boolean }[] }

export function buildPeople(rocket: Rocket): Record<string, Person> {
  const map: Record<string, Person> = {};
  rocket.missions.forEach((m) => (m.crew || []).forEach(([pid, role, walked]) => {
    map[pid] ||= { id: pid, name: rocket.people[pid], flights: [], walked: false };
    map[pid].flights.push({ mission: m, role, walked: !!walked });
    if (walked) map[pid].walked = true;
  }));
  return map;
}

interface Props {
  rocket: Rocket;
  people: Record<string, Person>;
  filter: CFilter;
  setFilter: (f: CFilter) => void;
  mission: string;
  person: string | null;
  togglePerson: (id: string) => void;
  openMission: (id: string) => void;
}

export function Crew({ rocket, people, filter, setFilter, mission, person, togglePerson, openMission }: Props) {
  const { t } = useI18n();
  const all = Object.values(people);
  const cur = rocket.missions.find((m) => m.id === mission);
  const inMission = new Set((cur?.crew || []).map((c) => c[0]));
  const list = all.filter((p) => (filter === "walkers" ? p.walked : filter === "twice" ? p.flights.length > 1 : true));

  return (
    <>
      <div className="chips">
        {(["all", "walkers", "twice"] as CFilter[]).filter((f) => (f === "walkers" ? all.some((p) => p.walked) : f === "twice" ? all.some((p) => p.flights.length > 1) : true)).map((f) => (
          <button key={f} className={`chip${f === filter ? " is-active" : ""}`} onClick={() => setFilter(f)}>
            {f === filter && <motion.span layoutId="c-chip" className="chip-bg" transition={{ type: "spring", stiffness: 450, damping: 34 }} />}
            <span>{t.crewFilter[f]}</span>
          </button>
        ))}
      </div>
      <motion.div className="crew-grid" layout>
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div
              layout
              key={p.id}
              data-person={p.id}
              className={`crew-card${inMission.has(p.id) ? " is-in-mission" : ""}${person === p.id ? " is-active" : ""}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              onClick={() => togglePerson(p.id)}
              tabIndex={0}
              role="button"
              onKeyDown={(e) => e.key === "Enter" && togglePerson(p.id)}
            >
              <Avatar id={p.id} name={p.name} large />
              <div className="crew-body">
                <strong>{p.name}</strong>
                <div className="crew-badges">
                  {p.walked && <span className="cb cb--moon">{MOON_ICON}{t.moonwalker}</span>}
                  {p.flights.length > 1 && <span className="cb cb--twice">{p.flights.length}×</span>}
                </div>
                <div className="crew-flights">
                  {p.flights.map((f) => (
                    <button key={f.mission.id} className={`cf${f.mission.id === mission ? " is-active" : ""}`} title={t.roles[f.role as keyof typeof t.roles]}
                      onClick={(e) => { e.stopPropagation(); openMission(f.mission.id); }}>
                      {f.mission.name} <small>{f.role}</small>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
