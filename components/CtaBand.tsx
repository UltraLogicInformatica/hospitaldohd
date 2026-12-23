import { Icon } from "./Icon";
import { wa } from "@/lib/site";
import type { Dict } from "@/lib/i18n";

export default function CtaBand({ t }: { t: Dict["cta"] }) {
  return (
    <section className="cta-band">
      <div className="container cta-band-inner reveal">
        <img src="/cruz.png" alt="" width={72} height={72} className="cta-cross" />
        <div>
          <h2>{t.title}</h2>
          <p>{t.text}</p>
        </div>
        <a href={wa(t.waMsg)} className="btn btn-white btn-lg" target="_blank" rel="noopener">
          <Icon name="whats" /> {t.button}
        </a>
      </div>
    </section>
  );
}
