"use client";

import { openProblemTab } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a href="#topo" className="brand brand-footer">
            <img src="/logo.png" alt="Hospital do HD®" width={816} height={128} className="brand-logo" />
          </a>
          <p>Especialistas em recuperação de dados desde 1997.</p>
        </div>
        <div>
          <h3>Serviços</h3>
          <ul>
            <li><a href="#servidores">Servidores e RAID</a></li>
            <li><a href="#problemas" onClick={() => openProblemTab("ransomware")}>Ransomware e vírus</a></li>
            <li><a href="#problemas" onClick={() => openProblemTab("hd")}>HD interno (desktop e notebook)</a></li>
            <li><a href="#problemas" onClick={() => openProblemTab("hd-externo")}>HD externo</a></li>
            <li><a href="#problemas" onClick={() => openProblemTab("ssd")}>SSD e NVMe</a></li>
            <li><a href="#problemas" onClick={() => openProblemTab("pendrive")}>Pendrive e cartão</a></li>
          </ul>
        </div>
        <div>
          <h3>Atendimento</h3>
          <ul>
            <li><a href="#envio">Enviar disco</a></li>
            <li><a href="#como-funciona">Como funciona</a></li>
            <li><a href="#pagamento">Pagamento</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </div>
        <div>
          <h3>Empresa</h3>
          <p>Hospital do HD Com. e Serv. de Inf. Ltda.<br />CNPJ 05.043.517/0001-81</p>
        </div>
      </div>
      <div className="container footer-bottom">
        © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Hospital do HD®. Todos os direitos reservados.
      </div>
    </footer>
  );
}
