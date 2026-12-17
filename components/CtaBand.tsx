import { Icon } from "./Icon";
import { wa } from "@/lib/site";

export default function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-band-inner reveal">
        <img src="/cruz.png" alt="" width={72} height={72} className="cta-cross" />
        <div>
          <h2>Cada minuto conta para os seus dados.</h2>
          <p>Desligue o equipamento e fale com um especialista agora.</p>
        </div>
        <a href={wa("Olá, preciso de ajuda urgente.")} className="btn btn-white btn-lg" target="_blank" rel="noopener">
          <Icon name="whats" /> Chamar no WhatsApp
        </a>
      </div>
    </section>
  );
}
