"use client";

import { openProblemTab } from "@/lib/site";
import type { Dict } from "@/lib/i18n";

export default function Footer({ t }: { t: Dict["footer"] }) {
  const s = t.servicesLinks;
  const a = t.supportLinks;
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a href="#topo" className="brand brand-footer">
            <img src="/logo.png" alt="Hospital do HD®" width={816} height={128} className="brand-logo" />
          </a>
          <p>{t.tagline}</p>
        </div>
        <div>
          <h3>{t.services}</h3>
          <ul>
            <li><a href="#servidores">{s.servers}</a></li>
            <li><a href="#problemas" onClick={() => openProblemTab("ransomware")}>{s.ransomware}</a></li>
            <li><a href="#problemas" onClick={() => openProblemTab("hd")}>{s.hd}</a></li>
            <li><a href="#problemas" onClick={() => openProblemTab("hd-externo")}>{s.hdExt}</a></li>
            <li><a href="#problemas" onClick={() => openProblemTab("ssd")}>{s.ssd}</a></li>
            <li><a href="#problemas" onClick={() => openProblemTab("pendrive")}>{s.pendrive}</a></li>
          </ul>
        </div>
        <div>
          <h3>{t.support}</h3>
          <ul>
            <li><a href="#envio">{a.send}</a></li>
            <li><a href="#endereco">{a.address}</a></li>
            <li><a href="#como-funciona">{a.how}</a></li>
            <li><a href="#pagamento">{a.payment}</a></li>
            <li><a href="#contato">{a.contact}</a></li>
          </ul>
        </div>
        <div>
          <h3>{t.company}</h3>
          <p>Hospital do HD Com. e Serv. de Inf. Ltda.<br />CNPJ 05.043.517/0001-81</p>
        </div>
      </div>
      <div className="container footer-bottom">
        © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Hospital do HD®. {t.rights}
      </div>
    </footer>
  );
}
