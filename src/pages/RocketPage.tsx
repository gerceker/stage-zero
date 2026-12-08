import { useMemo, useState } from "react";
import type { Rocket } from "../data/types";
import { useI18n } from "../i18n";
import { Hero } from "../components/Hero";
import { Reveal, SectionHead } from "../components/Reveal";
import { StageExplorer } from "../components/StageExplorer";
import { FlightProfile } from "../components/FlightProfile";
import { PartsExplorer } from "../components/PartsExplorer";
import { MissionCard, Timeline, missionMatches, type MFilter } from "../components/Missions";
import { Crew, buildPeople, type CFilter } from "../components/Crew";
import { Gallery, Trivia } from "../components/Gallery";
import { Topbar } from "../components/Topbar";
import { motion } from "motion/react";

export function RocketPage({ rocket, onMenu }: { rocket: Rocket; onMenu: () => void }) {
  const { t, L } = useI18n();
  const [mFilter, setMFilter] = useState<MFilter>("all");
  const [mission, setMissionState] = useState(rocket.missions.find((m) => m.id === rocket.featuredMission)?.id ?? rocket.missions[0].id);
  const [cFilter, setCFilter] = useState<CFilter>("all");
  const [person, setPerson] = useState<string | null>(null);
  const people = useMemo(() => buildPeople(rocket), [rocket]);
  const personMissions = person ? new Set(people[person].flights.map((f) => f.mission.id)) : null;

  const years = rocket.missions.map((m) => +m.date.slice(0, 4));
  const span = Math.max(...years) - Math.min(...years) + 1;
  const all = Object.values(people);
  const seats = all.reduce((a, p) => a + p.flights.length, 0);

  const setFilter = (f: MFilter) => {
    setMFilter(f);
    const cur = rocket.missions.find((m) => m.id === mission)!;
    if (!missionMatches(cur, f)) {
      const first = rocket.missions.find((m) => missionMatches(m, f));
      if (first) setMissionState(first.id);
    }
  };
  const openMission = (id: string) => {
    setMissionState(id);
    if (!missionMatches(rocket.missions.find((m) => m.id === id)!, mFilter)) setMFilter("all");
    document.getElementById("sec-missions")?.scrollIntoView({ behavior: "smooth" });
  };
  const togglePerson = (id: string) => setPerson((p) => (p === id ? null : id));

  const hasParts = rocket.components.length > 0;
  const hasCrew = all.length > 0;
  const sections = ([
    ["sec-overview", t.nav.overview], ["sec-stages", t.nav.stages], hasParts && ["sec-parts", t.nav.parts], ["sec-flight", t.nav.flight],
    ["sec-missions", t.nav.missions], hasCrew && ["sec-crew", t.nav.crew], ["sec-gallery", t.nav.gallery]
  ] as ([string, string] | false)[]).filter(Boolean) as [string, string][];
  const missionsSub = rocket.launchCount
    ? t.missionsHighlights(rocket.missions.length, L(rocket.launchCount.note))
    : t.missionsSub(rocket.missions.length, span);
  const mProps = { rocket, filter: mFilter, setFilter, mission, setMission: setMissionState, person, togglePerson, personMissions };

  return (
    <>
      <Topbar sections={sections} onMenu={onMenu} />
      <Hero rocket={rocket} />

      <Reveal className="section">
        <div className="overview-grid">
          <div className="prose">
            <h2 className="section-title">{t.overviewTitle}</h2>
            {L(rocket.overview).map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <aside className="facts">
            <h3>{t.factsTitle}</h3>
            <dl>
              {rocket.facts.map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.04 * i }}>
                  <dt>{L(f.k)}</dt><dd>{L(f.v)}</dd>
                </motion.div>
              ))}
            </dl>
          </aside>
        </div>
      </Reveal>

      <Reveal className="section" id="sec-stages">
        <SectionHead title={t.stagesTitle} sub={t.stagesHint} />
        <StageExplorer rocket={rocket} />
      </Reveal>

      {hasParts && (
        <Reveal className="section" id="sec-parts">
          <SectionHead title={t.partsTitle} sub={t.partsSub} />
          <PartsExplorer rocket={rocket} />
        </Reveal>
      )}

      <Reveal className="section" id="sec-flight">
        <SectionHead title={L(rocket.vehicle.flightTitle)} sub={t.flightHint} />
        <FlightProfile rocket={rocket} />
      </Reveal>

      <Reveal className="section" id="sec-missions">
        <SectionHead title={t.missionsTitle} sub={missionsSub} />
        <Timeline {...mProps} />
        <MissionCard {...mProps} />
      </Reveal>

      {hasCrew && (
        <Reveal className="section" id="sec-crew">
          <SectionHead title={t.crewTitle(rocket.name)} sub={t.crewSub(all.length, seats, all.filter((p) => p.walked).length)} />
          <Crew rocket={rocket} people={people} filter={cFilter} setFilter={setCFilter} mission={mission} person={person} togglePerson={togglePerson} openMission={openMission} />
        </Reveal>
      )}

      <Reveal className="section" id="sec-gallery">
        <SectionHead title={t.galleryTitle} />
        <Gallery rocket={rocket} />
      </Reveal>

      <Reveal className="section">
        <Trivia rocket={rocket} />
      </Reveal>

      <footer className="footer">{t.credits}</footer>
    </>
  );
}
