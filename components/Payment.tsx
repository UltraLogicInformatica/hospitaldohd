import { Icon } from "./Icon";
import { wa } from "@/lib/site";

export default function Payment() {
  return (
    <section className="section section-alt" id="pagamento">
      <div className="container pay-grid">
        <div className="pay-copy reveal">
          <span className="eyebrow">Pagamento facilitado</span>
          <h2>Só paga se recuperar.<br /><span className="grad">E parcela em até 3x sem juros.</span></h2>
          <p>Sem taxas escondidas. Se não conseguirmos recuperar seus dados, você não paga a recuperação.</p>
          <a href={wa("Olá, gostaria de um orçamento.")} className="btn btn-primary btn-lg" target="_blank" rel="noopener">Pedir orçamento grátis</a>
        </div>
        <div className="pay-cards reveal">
          <div className="pay-highlight">
            <span className="big"><small>até</small>3x</span>
            <span>sem juros<br />no cartão</span>
          </div>
          <div className="pay-methods">
            <span className="pm pm-visa">VISA</span>
            <span className="pm pm-master"><i></i><i></i>Mastercard</span>
            <span className="pm pm-amex">AMEX</span>
            <span className="pm pm-elo">elo</span>
            <span className="pm pm-hiper">Hipercard</span>
            <span className="pm pm-diners">Diners Club</span>
            <span className="pm pm-boleto"><Icon name="barcode" /> Boleto*</span>
          </div>
          <small className="pay-note">*Boleto sujeito à aprovação de cadastro para empresas.</small>
        </div>
      </div>
    </section>
  );
}
