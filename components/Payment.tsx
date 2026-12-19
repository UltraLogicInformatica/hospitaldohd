import { Icon } from "./Icon";
import { wa } from "@/lib/site";

export default function Payment() {
  return (
    <section className="section section-alt" id="pagamento">
      <div className="container pay-grid">
        <div className="pay-copy reveal">
          <span className="eyebrow">Pagamento facilitado</span>
          <h2>Só paga se recuperar os dados.<br /><span className="grad">E parcela em até 5x sem juros.</span></h2>
          <p>Sem taxas escondidas. Se não conseguirmos recuperar seus dados, você não paga a recuperação.</p>
          <a href={wa("Olá, gostaria de um orçamento.")} className="btn btn-primary btn-lg" target="_blank" rel="noopener">Pedir orçamento grátis</a>
        </div>
        <div className="pay-cards reveal">
          <div className="pay-highlight">
            <span className="big"><small>até</small>5x</span>
            <span>sem juros<br />no cartão</span>
          </div>
          <div className="pay-methods">
            <span className="pm pm-visa">VISA</span>
            <span className="pm pm-master"><i></i><i></i>Mastercard</span>
            <span className="pm pm-logo"><img src="/cardslogo/amex-logo.png" alt="American Express" width={112} height={112} loading="lazy" /></span>
            <span className="pm pm-logo"><img src="/cardslogo/elo-logo.png" alt="Elo" width={112} height={112} loading="lazy" /></span>
            <span className="pm pm-logo"><img src="/cardslogo/hipercard-logo.png" alt="Hipercard" width={219} height={96} loading="lazy" className="pm-wide" /></span>
            <span className="pm pm-logo"><img src="/cardslogo/diners-logo.png" alt="Diners Club International" width={162} height={112} loading="lazy" /></span>
            <span className="pm pm-boleto"><Icon name="barcode" /> Boleto*</span>
          </div>
          <small className="pay-note">*Boleto sujeito à aprovação de cadastro para empresas.</small>
        </div>
      </div>
    </section>
  );
}
