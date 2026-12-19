import { Icon } from "./Icon";
import { wa } from "@/lib/site";

export default function Hero() {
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
            <span className="eyebrow reveal"><span className="pulse-dot" aria-hidden="true"></span> Pronto-atendimento para seus dados</span>
            <h1 className="reveal">Perdeu arquivos?<br /><span className="grad">A gente recupera.</span></h1>
            <p className="lead reveal">
              Especialistas em recuperação de dados de HD interno (desktop e notebook), HD externo, SSD, servidores, RAID, pendrive e cartão de memória desde 1997.{" "}
              <strong>Diagnóstico grátis e você só paga se recuperarmos os dados.</strong>
            </p>
            <div className="hero-ctas reveal">
              <a href={wa("Olá, gostaria de um diagnóstico grátis.")} className="btn btn-primary btn-lg" target="_blank" rel="noopener">
                <Icon name="whats" /> Falar no WhatsApp
              </a>
              <a href="#envio" className="btn btn-outline btn-lg"><Icon name="box" /> Enviar meu disco</a>
            </div>
            <ul className="hero-badges reveal">
              <li><Icon name="check" /> Diagnóstico grátis</li>
              <li><Icon name="check" /> Sem recuperação dos dados, sem custo</li>
              <li><Icon name="check" /> Até 5x sem juros</li>
            </ul>
          </div>
          <div className="hero-art reveal">
            <div className="mascot-frame">
              <img src="/mascote.jpg" alt="Mascote do Hospital do HD: um médico sorridente examinando um HD com o estetoscópio" width={1090} height={810} />
            </div>
          </div>
        </div>
      </section>

      <section className="stats" aria-label="Números do Hospital do HD">
        <div className="container stats-grid">
          <div className="stat reveal"><strong data-count="29" data-suffix=" anos" id="yearsExp">29 anos</strong><span>de experiência</span></div>
          <div className="stat reveal"><strong data-count="64000" data-prefix="+">+64.000</strong><span>equipamentos recebidos</span></div>
          <div className="stat reveal"><strong>R$ 0</strong><span>se não recuperarmos os dados</span></div>
          <div className="stat reveal"><strong>Sede própria</strong><span>no centro de São Paulo</span></div>
        </div>
      </section>
    </>
  );
}
