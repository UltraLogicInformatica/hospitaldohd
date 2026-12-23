import { Icon } from "./Icon";
import { Rich } from "./Rich";
import { wa } from "@/lib/site";
import type { Dict } from "@/lib/i18n";

export default function HowItWorks({ t }: { t: Dict["how"] }) {
  return (
    <section className="section" id="como-funciona">
      <div className="container">
        <header className="section-head reveal">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2>{t.title}</h2>
        </header>
        <ol className="steps">
          {t.steps.map((s, i) => (
            <li className="step reveal" key={s.title}>
              <span className="step-num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="guarantee reveal">
          <span className="guarantee-icon"><Icon name="shield" /></span>
          <div>
            <h3>{t.guaranteeTitle}</h3>
            <p><Rich text={t.guaranteeText} /></p>
          </div>
          <a href={wa(t.waMsg)} className="btn btn-white btn-lg" target="_blank" rel="noopener">
            {t.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
