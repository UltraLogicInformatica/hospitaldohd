import { Icon } from "./Icon";
import { wa } from "@/lib/site";
import type { Dict } from "@/lib/i18n";

export default function Payment({ t }: { t: Dict["payment"] }) {
  return (
    <section className="section section-alt" id="pagamento">
      <div className="container pay-grid">
        <div className="pay-copy reveal">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2>{t.title1}<br /><span className="grad">{t.title2}</span></h2>
          <p>{t.text}</p>
          <a href={wa(t.waMsg)} className="btn btn-primary btn-lg" target="_blank" rel="noopener">{t.cta}</a>
        </div>
        <div className="pay-cards reveal">
          <div className="pay-highlight">
            <span className="big"><small>{t.upTo}</small>5x</span>
            <span>{t.noInterest}<br />{t.onCard}</span>
          </div>
          <div className="pay-methods">
            <span className="pm pm-pix"><Icon name="pix" /> Pix <small>{t.pixNote}</small></span>
            <span className="pm pm-visa">VISA</span>
            <span className="pm pm-master"><i></i><i></i>Mastercard</span>
            <span className="pm pm-logo"><img src="/cardslogo/amex-logo.png" alt="American Express" width={112} height={112} loading="lazy" /></span>
            <span className="pm pm-logo"><img src="/cardslogo/elo-logo.png" alt="Elo" width={112} height={112} loading="lazy" /></span>
            <span className="pm pm-logo"><img src="/cardslogo/hipercard-logo.png" alt="Hipercard" width={219} height={96} loading="lazy" className="pm-wide" /></span>
            <span className="pm pm-logo"><img src="/cardslogo/diners-logo.png" alt="Diners Club International" width={162} height={112} loading="lazy" /></span>
            <span className="pm pm-boleto"><Icon name="barcode" /> {t.boleto}</span>
          </div>
          <small className="pay-note">{t.note}</small>
        </div>
      </div>
    </section>
  );
}
