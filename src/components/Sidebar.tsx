import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "motion/react";
import { REGISTRY, ROCKET_INDEX } from "../data/registry";
import { useI18n } from "../i18n";
import { LangSwitch } from "./LangSwitch";
import { Logo, Wordmark } from "./Logo";

export function AgencyLogo({ agency, className }: { agency: string; className: string }) {
  const a = REGISTRY.agencies[agency];
  return a.logo
    ? <img className={className} src={a.logo} alt={a.name} />
    : <span className={`${className} ${className}--text`}>{a.name.split(/[ /]/)[0].slice(0, 6)}</span>;
}

export function Sidebar({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  const { t, L } = useI18n();
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();

  const groups: Record<string, typeof ROCKET_INDEX> = {};
  ROCKET_INDEX.filter((r) => {
    if (!query) return true;
    return [r.name, REGISTRY.agencies[r.agency].name, L(REGISTRY.countries[r.country].name)].join(" ").toLowerCase().includes(query);
  }).forEach((r) => (groups[r.country] ||= []).push(r));

  return (
    <aside className={`sidebar${open ? " is-open" : ""}`}>
      <div className="brand">
        <Logo className="brand-mark" />
        <div>
          <Wordmark className="brand-title" />
          <div className="brand-sub">{t.siteSub}</div>
        </div>
      </div>

      <label className="search">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m20 20-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        <input type="search" value={q} placeholder={t.search} onChange={(e) => setQ(e.target.value)} />
      </label>

      <nav className="rocket-list">
        {Object.keys(groups).length === 0 && <p className="rl-empty">—</p>}
        {Object.entries(groups).map(([c, list]) => {
          const country = REGISTRY.countries[c];
          return (
            <div className="rl-group" key={c}>
              <div className="rl-country"><img src={country.flag} alt="" />{L(country.name)}</div>
              {list.map((r) => (
                <NavLink key={r.id} to={`/${r.id}`} onClick={onNavigate} className={({ isActive }) => `rl-item${isActive ? " is-active" : ""}${r.ready ? "" : " is-soon"}`}>
                  {({ isActive }) => (
                    <>
                      {isActive && <motion.span layoutId="rl-active" className="rl-active-bg" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                      <AgencyLogo agency={r.agency} className="rl-logo" />
                      <span className="rl-text">
                        <span className="rl-name">{r.name}</span>
                        <span className="rl-meta"><img className="rl-flag" src={country.flag} alt="" />{REGISTRY.agencies[r.agency].name} · {r.years}</span>
                      </span>
                      {!r.ready && <span className="rl-soon">{t.soon}</span>}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          );
        })}
      </nav>

      <div className="sidebar-foot"><LangSwitch /></div>
    </aside>
  );
}
