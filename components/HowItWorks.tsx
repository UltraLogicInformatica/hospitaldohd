import { Icon } from "./Icon";
import { wa } from "@/lib/site";

const STEPS = [
  { title: "Fale com a gente", text: "Pelo WhatsApp, telefone ou formulário. Explicamos como proteger seus dados até a chegada do equipamento." },
  { title: "Diagnóstico grátis", text: "Traga ao nosso escritório ou envie pelos Correios ou transportadora. Avaliamos sem custo." },
  { title: "Você confere", text: "Recuperados os dados, você confere os arquivos online ou pessoalmente antes de pagar." },
  { title: "Receba seus dados", text: "Entregamos seus arquivos em um HD ou pendrive." },
];

export default function HowItWorks() {
  return (
    <section className="section" id="como-funciona">
      <div className="container">
        <header className="section-head reveal">
          <span className="eyebrow">Simples e seguro, sem pegadinhas</span>
          <h2>Como funciona</h2>
        </header>
        <ol className="steps">
          {STEPS.map((s, i) => (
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
            <h3>Só cobramos se recuperarmos os dados</h3>
            <p>Se não conseguirmos recuperar os dados, você <strong>não paga nada pela recuperação</strong>. Sem taxas e sem pegadinhas.</p>
          </div>
          <a href={wa("Olá, gostaria de um diagnóstico grátis.")} className="btn btn-white btn-lg" target="_blank" rel="noopener">
            Quero meu diagnóstico grátis
          </a>
        </div>
      </div>
    </section>
  );
}
