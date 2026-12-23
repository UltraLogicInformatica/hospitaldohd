import { Icon } from "./Icon";
import { wa } from "@/lib/site";
import type { Dict } from "@/lib/i18n";

export default function Hero({ t, s, locale }: { t: Dict["hero"]; s: Dict["stats"]; locale: string }) {
  const d = s.devices;
  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <svg className="waves" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path className="wave w1" d="M0,160 C240,220 480,100 720,150 C960,200 1200,120 1440,160 L1440,320 L0,320 Z" />
            <path className="wave w2" d="M0,200 C260,150 520,250 780,200 C1040,150 1240,230 1440,190 L1440,320 L0,320 Z" />
          </svg>
          <span className="orb o1"></span>
          <span className="orb o2"></span>
        </div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow reveal"><span className="pulse-dot" aria-hidden="true"></span> {t.eyebrow}</span>
            <h1 className="reveal">{t.title1}<br /><span className="grad">{t.title2}</span></h1>
            <p className="lead reveal">
              {t.lead}{" "}
              <strong>{t.leadStrong}</strong>
            </p>
            <div className="hero-ctas reveal">
              <a href={wa(t.waMsg)} className="btn btn-primary btn-lg" target="_blank" rel="noopener">
                <Icon name="whats" /> {t.ctaWa}
              </a>
              <a href="#envio" className="btn btn-outline btn-lg"><Icon name="box" /> {t.ctaSend}</a>
            </div>
            <ul className="hero-badges reveal">
              {t.badges.map((b) => <li key={b}><Icon name="check" /> {b}</li>)}
            </ul>
          </div>
          <div className="hero-art reveal">
            <div className="mascot-frame">
              <img src="/mascote.jpg" alt={t.mascotAlt} width={1090} height={810} />
            </div>
          </div>
        </div>
      </section>

      <section className="stats" aria-label={s.label}>
        <div className="container stats-grid">
          <div className="stat reveal"><strong data-count="30" data-suffix={s.yearsSuffix} id="yearsExp">{`30${s.yearsSuffix}`}</strong><span>{s.years}</span></div>
          <div className="stat reveal">
            <strong data-count={d.count} data-prefix={d.prefix} data-suffix={d.suffix}>{`${d.prefix}${d.count.toLocaleString(locale)}${d.suffix}`}</strong>
            <span>{d.label}</span>
          </div>
          <div className="stat reveal"><strong>{s.zero}</strong><span>{s.zeroLabel}</span></div>
          <div className="stat reveal"><strong>{s.office}</strong><span>{s.officeLabel}</span></div>
        </div>
      </section>
    </>
  );
}
