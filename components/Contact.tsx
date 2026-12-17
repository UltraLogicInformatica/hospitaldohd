import { Icon } from "./Icon";
import { ADDRESS, EMAIL, PHONES, TEL, WHATSAPP_SECOND, wa } from "@/lib/site";

export default function Contact() {
  return (
    <section className="section" id="contato">
      <div className="container contact-grid">
        <div className="reveal">
          <span className="eyebrow">Fale conosco</span>
          <h2>Estamos no centro de São Paulo</h2>
          <ul className="contact-list">
            <li>
              <a href={wa()} target="_blank" rel="noopener" className="contact-main">
                <Icon name="whats" /><span><small>WhatsApp principal</small>{PHONES.whatsappMain}</span>
              </a>
            </li>
            <li>
              <a href={wa(undefined, WHATSAPP_SECOND)} target="_blank" rel="noopener">
                <Icon name="whats" /><span><small>WhatsApp secundário</small>{PHONES.whatsappSecond}</span>
              </a>
            </li>
            <li>
              <span className="contact-phones">
                <Icon name="phone" />
                <span>
                  <small>Telefones fixos</small>
                  <a href={TEL.fixo1}>{PHONES.fixo1}</a> · <a href={TEL.fixo2}>{PHONES.fixo2}</a> · <a href={TEL.fixo3}>{PHONES.fixo3}</a>
                </span>
              </span>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}><Icon name="mail" /><span><small>E-mail</small>{EMAIL}</span></a>
            </li>
            <li>
              <span><Icon name="pin" /><span><small>Endereço</small>{ADDRESS}</span></span>
            </li>
            <li>
              <span><Icon name="clock" /><span><small>Horário</small>Seg–Sex 9h às 18h · Sáb 9h às 13h</span></span>
            </li>
          </ul>
        </div>
        <div className="map reveal">
          <iframe
            title="Mapa: Hospital do HD, Rua Maria Paula 123, São Paulo"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Rua+Maria+Paula,+123,+Bela+Vista,+S%C3%A3o+Paulo+-+SP&output=embed"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
