import { useEffect, useState } from "react";
import { HashRouter, Link, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { I18nProvider, useI18n } from "./i18n";
import { REGISTRY, ROCKETS, ROCKET_INDEX } from "./data/registry";
import { Sidebar } from "./components/Sidebar";
import { Topbar } from "./components/Topbar";
import { RocketPage } from "./pages/RocketPage";

function ComingSoon({ id, onMenu }: { id: string; onMenu: () => void }) {
  const { t, L } = useI18n();
  const item = ROCKET_INDEX.find((r) => r.id === id);
  return (
    <>
      <Topbar sections={[]} onMenu={onMenu} />
      <section className="coming-soon">
        {item && (
          <>
            <motion.div className="hero-badges" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <span className="badge"><img src={REGISTRY.countries[item.country].flag} alt="" />{L(REGISTRY.countries[item.country].name)}</span>
              <span className="badge">{REGISTRY.agencies[item.agency].name}</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>{item.name}</motion.h1>
          </>
        )}
        <h2>{t.comingSoonTitle}</h2>
        <p>{t.comingSoonText}</p>
        <Link className="btn" to="/saturn-v">{t.goSaturn} →</Link>
      </section>
    </>
  );
}

function RocketRoute({ onMenu }: { onMenu: () => void }) {
  const { id = "" } = useParams();
  const rocket = ROCKETS[id];
  return (
    <motion.div key={id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      {rocket ? <RocketPage rocket={rocket} onMenu={onMenu} /> : <ComingSoon id={id} onMenu={onMenu} />}
    </motion.div>
  );
}

function Shell() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => { window.scrollTo(0, 0); setOpen(false); }, [location.pathname]);

  return (
    <div className="layout">
      <Sidebar open={open} onNavigate={() => setOpen(false)} />
      <AnimatePresence>
        {open && <motion.div className="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />}
      </AnimatePresence>
      <main className="main">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/:id" element={<RocketRoute onMenu={() => setOpen((o) => !o)} />} />
            <Route path="*" element={<Navigate to="/saturn-v" replace />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <HashRouter>
        <Shell />
      </HashRouter>
    </I18nProvider>
  );
}
