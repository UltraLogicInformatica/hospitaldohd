"use client";

import { Icon, type IconName } from "./Icon";
import { openProblemTab } from "@/lib/site";

const SERVICES: { icon: IconName; title: string; text: string; tab?: string; red?: boolean }[] = [
  { icon: "lock", title: "Ransomware e vírus", text: "Arquivos sequestrados ou corrompidos por ataque. Não pague o resgate antes de falar com a gente.", tab: "ransomware", red: true },
  { icon: "hdd", title: "HD interno (desktop e notebook)", text: "HD do computador de mesa ou do notebook com barulho, que não reconhece, queimou ou foi formatado.", tab: "hd" },
  { icon: "hdd-ext", title: "HD externo", text: "HD portátil USB que caiu no chão, está com o conector quebrado, não aparece ou pede para formatar.", tab: "hd-externo" },
  { icon: "chip", title: "SSD e NVMe", text: "SSD que sumiu do sistema, travou em modo seguro ou perdeu dados após atualização.", tab: "ssd" },
  { icon: "usb", title: "Pendrive, cartão e celular", text: "Cartão SD, microSD, pendrive quebrado e chips de memória.", tab: "pendrive" },
  { icon: "key", title: "BitLocker e criptografia", text: "Discos criptografados com falha física ou lógica.", tab: "bitlocker" },
];

export default function Services() {
  return (
    <section className="section" id="servicos">
      <div className="container">
        <header className="section-head reveal">
          <span className="eyebrow">Nossas especialidades</span>
          <h2>Qual é a emergência?</h2>
          <p>Escolha o tipo de equipamento ou problema para ver como podemos ajudar.</p>
        </header>
        <div className="cards">
          <a className="card card-featured reveal" href="#servidores">
            <span className="card-tag">Empresas</span>
            <span className="card-icon"><Icon name="server" /></span>
            <h3>Servidores, RAID e redes</h3>
            <p>NAS, storage, RAID 0/1/5/6/10, máquinas virtuais e bancos de dados. Prioridade para empresas paradas.</p>
            <span className="card-link">Ver detalhes →</span>
          </a>
          {SERVICES.map((s) => (
            <a key={s.title} className="card reveal" href="#problemas" onClick={() => s.tab && openProblemTab(s.tab)}>
              <span className={`card-icon${s.red ? " red" : ""}`}><Icon name={s.icon} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="card-link">Ver detalhes →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
