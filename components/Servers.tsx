import { Fragment } from "react";
import { Icon } from "./Icon";
import { PHONES, TEL, wa } from "@/lib/site";
import type { Dict } from "@/lib/i18n";

// cada linha do rack: true = disco ok, false = disco com falha
const RACK = [
  [true, true, false, true],
  [true, true, true, true],
  [true, false, true, true],
];

export default function Servers({ t }: { t: Dict["servers"] }) {
  return (
    <section className="section servers" id="servidores">
      <div className="servers-bg" aria-hidden="true">
        <svg className="net" viewBox="0 0 600 400">
          <g className="net-lines">
            <path d="M60 80 L220 160 L380 90 L540 170" />
            <path d="M220 160 L260 320 L460 300 L540 170" />
            <path d="M60 80 L100 280 L260 320" />
            <path d="M380 90 L460 300" />
          </g>
          <g className="net-nodes">
            <circle cx="60" cy="80" r="6" /><circle cx="220" cy="160" r="8" /><circle cx="380" cy="90" r="6" />
            <circle cx="540" cy="170" r="8" /><circle cx="260" cy="320" r="6" /><circle cx="460" cy="300" r="7" />
            <circle cx="100" cy="280" r="5" />
          </g>
        </svg>
      </div>
      <div className="container servers-grid">
        <div className="servers-copy">
          <span className="eyebrow eyebrow-light">{t.eyebrow}</span>
          <h2 className="reveal">{t.title}</h2>
          <p className="reveal">{t.text}</p>
          <ul className="server-list reveal">
            {t.items.map((it) => <li key={it}><Icon name="check" /> {it}</li>)}
          </ul>
          <div className="hero-ctas reveal">
            <a href={wa(t.waMsg)} className="btn btn-white btn-lg" target="_blank" rel="noopener">
              <Icon name="whats" /> {t.cta}
            </a>
            <a href={TEL.fixo1} className="btn btn-outline-light btn-lg"><Icon name="phone" /> {PHONES.fixo1}</a>
          </div>
        </div>
        <div className="raid-visual reveal" aria-hidden="true">
          <div className="rack">
            {RACK.map((row, r) => (
              <div className="rack-row" key={r}>
                {row.map((ok, k) => (
                  <Fragment key={k}>
                    <span className={`led ${ok ? "ok" : "fail"}`}></span>
                    <span className="bay"></span>
                  </Fragment>
                ))}
              </div>
            ))}
            <div className="rack-label">{t.rackStatus} <b>{t.rackRecovering}</b></div>
            <div className="progress"><span></span></div>
          </div>
          <div className="server-steps">
            {t.steps.map((s, i) => <div key={s}><b>{i + 1}</b> {s}</div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
