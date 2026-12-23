"use client";

import { Icon, type IconName } from "./Icon";
import { openProblemTab } from "@/lib/site";
import type { Dict } from "@/lib/i18n";

type Key = keyof Dict["services"]["items"];
const SERVICES: { key: Key; icon: IconName; tab: string; red?: boolean }[] = [
  { key: "ransomware", icon: "lock", tab: "ransomware", red: true },
  { key: "hd", icon: "hdd", tab: "hd" },
  { key: "hdExt", icon: "hdd-ext", tab: "hd-externo" },
  { key: "ssd", icon: "chip", tab: "ssd" },
  { key: "pendrive", icon: "usb", tab: "pendrive" },
  { key: "bitlocker", icon: "key", tab: "bitlocker" },
];

export default function Services({ t }: { t: Dict["services"] }) {
  return (
    <section className="section" id="servicos">
      <div className="container">
        <header className="section-head reveal">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2>{t.title}</h2>
          <p>{t.intro}</p>
        </header>
        <div className="cards">
          <a className="card card-featured reveal" href="#servidores">
            <span className="card-tag">{t.featured.tag}</span>
            <span className="card-icon"><Icon name="server" /></span>
            <h3>{t.featured.title}</h3>
            <p>{t.featured.text}</p>
            <span className="card-link">{t.more}</span>
          </a>
          {SERVICES.map((s) => (
            <a key={s.key} className="card reveal" href="#problemas" onClick={() => openProblemTab(s.tab)}>
              <span className={`card-icon${s.red ? " red" : ""}`}><Icon name={s.icon} /></span>
              <h3>{t.items[s.key].title}</h3>
              <p>{t.items[s.key].text}</p>
              <span className="card-link">{t.more}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
