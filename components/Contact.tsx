import { Icon } from "./Icon";
import { ADDRESS, EMAIL, PHONES, TEL, WHATSAPP_SECOND, wa } from "@/lib/site";
import type { Dict } from "@/lib/i18n";

export default function Contact({ t }: { t: Dict["contact"] }) {
  return (
    <section className="section" id="contato">
      {/* âncora do botão "Endereço": leva ao início da seção */}
      <span id="endereco" className="anchor" aria-hidden="true" />
      <div className="container contact-grid">
        <div className="reveal">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2>{t.title}</h2>
          <ul className="contact-list">
            <li>
              <a href={wa()} target="_blank" rel="noopener" className="contact-main">
                <Icon name="whats" /><span><small>{t.waMain}</small>{PHONES.whatsappMain}</span>
              </a>
            </li>
            <li>
              <a href={wa(undefined, WHATSAPP_SECOND)} target="_blank" rel="noopener">
                <Icon name="whats" /><span><small>{t.waSecond}</small>{PHONES.whatsappSecond}</span>
              </a>
            </li>
            <li>
              <span className="contact-phones">
                <Icon name="phone" />
                <span>
                  <small>{t.landlines}</small>
                  <a href={TEL.fixo1}>{PHONES.fixo1}</a> · <a href={TEL.fixo2}>{PHONES.fixo2}</a> · <a href={TEL.fixo3}>{PHONES.fixo3}</a>
                </span>
              </span>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}><Icon name="mail" /><span><small>{t.email}</small>{EMAIL}</span></a>
            </li>
            <li className="contact-address">
              <span><Icon name="pin" /><span><small>{t.address}</small>{ADDRESS}</span></span>
            </li>
            <li>
              <span><Icon name="clock" /><span><small>{t.hours}</small>{t.hoursText}</span></span>
            </li>
          </ul>
        </div>
        <div className="map reveal">
          <iframe
            title={t.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Rua+Maria+Paula,+123,+Bela+Vista,+S%C3%A3o+Paulo+-+SP&output=embed"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
