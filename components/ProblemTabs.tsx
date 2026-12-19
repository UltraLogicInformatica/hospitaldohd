"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { wa } from "@/lib/site";

type Problem = {
  id: string;
  icon: IconName;
  label: string;
  sub: string;
  title: string;
  intro: string;
  blockTitle: string;
  items: string[];
  aside: {
    title: string;
    danger?: boolean;
    text?: ReactNode;
    steps?: ReactNode[];
    cta: { label: string; href: string; external?: boolean; danger?: boolean };
  };
};

/** Tempo que cada problema fica na tela durante a troca automática (segundos). */
const AUTO_SECONDS = 8;

const PROBLEMS: Problem[] = [
  {
    id: "ransomware", icon: "lock", label: "Ransomware", sub: "Arquivos sequestrados",
    title: "Ransomware: arquivos sequestrados",
    intro: "O ransomware criptografa seus arquivos e exige pagamento para liberá-los. Em muitos casos conseguimos recuperar cópias, versões anteriores e áreas não afetadas do disco ou do servidor, sem pagar o resgate.",
    blockTitle: "Sinais comuns",
    items: ["Arquivos com extensões estranhas (.locked, .crypt, nomes aleatórios)", "Nota de resgate na área de trabalho ou em todas as pastas", "Servidor ou compartilhamentos de rede inacessíveis"],
    aside: {
      title: "O que fazer agora", danger: true,
      steps: [<><strong>Desligue da rede</strong> o computador ou servidor afetado.</>, <><strong>Não formate</strong> e não reinstale o sistema.</>, <><strong>Não pague o resgate</strong> antes de uma avaliação.</>, "Fale com a gente pelo WhatsApp."],
      cta: { label: "Atendimento de emergência", href: wa("Olá, sofri um ataque de ransomware."), external: true, danger: true },
    },
  },
  {
    id: "malware", icon: "bug", label: "Vírus e malware", sub: "Arquivos corrompidos",
    title: "Vírus e malware",
    intro: "Vírus e malwares podem apagar, esconder ou corromper arquivos, e danificar a estrutura do sistema de arquivos. Recuperamos os dados direto da mídia, sem depender do sistema infectado.",
    blockTitle: "Sinais comuns",
    items: ["Pastas que viraram atalhos ou sumiram", "Arquivos que não abrem ou aparecem com 0 KB", "Disco pedindo para ser formatado"],
    aside: {
      title: "Cuidados",
      steps: ["Pare de usar o disco afetado.", "Não rode programas de \"recuperação\" gratuitos: eles podem sobrescrever dados.", "Traga ou envie o equipamento para diagnóstico grátis."],
      cta: { label: "Enviar meu equipamento", href: "#envio" },
    },
  },
  {
    id: "hd", icon: "hdd", label: "HD interno", sub: "Desktop e notebook",
    title: "HD interno: desktop e notebook",
    intro: "Os HDs internos de computadores de mesa (3,5\") e de notebooks (2,5\") têm cabeças de leitura alinhadas milimetricamente sobre os discos. Poeira, oleosidade e tentativas sem a ferramenta certa podem causar danos irreversíveis. Por isso trabalhamos com os mesmos equipamentos usados nos EUA e no mundo.",
    blockTitle: "Sinais comuns",
    items: ["Faz barulho de \"clique\" ou não gira", "Não é reconhecido pelo computador", "Queimou, caiu ou molhou"],
    aside: {
      title: "Importante", danger: true,
      text: "Não abra o HD e não tente recuperar sozinho, com um amigo técnico ou com empresas sem qualificação. A maior parte das perdas permanentes acontece assim.",
      cta: { label: "Diagnóstico grátis", href: "#envio" },
    },
  },
  {
    id: "hd-externo", icon: "hdd-ext", label: "HD externo", sub: "Portátil USB",
    title: "HD externo: portátil USB",
    intro: "Por serem levados de um lado para o outro, os HDs externos sofrem com quedas, cabos puxados e conectores quebrados. Muitas vezes o defeito está na placa USB da caixa e o disco por dentro ainda guarda os seus dados.",
    blockTitle: "Sinais comuns",
    items: ["Caiu ou levou um tranco enquanto estava ligado", "Conector USB quebrado ou com mau contato", "Não aparece no computador ou pede para formatar", "Faz barulho de \"clique\" ou não gira"],
    aside: {
      title: "Importante", danger: true,
      text: "Não force o conector, não abra a caixa do HD e não aceite formatar quando o computador pedir. Desconecte e fale com a gente.",
      cta: { label: "Diagnóstico grátis", href: "#envio" },
    },
  },
  {
    id: "ssd", icon: "chip", label: "SSD", sub: "SSD e NVMe",
    title: "SSD: nova tecnologia",
    intro: "SSDs e NVMe guardam dados em chips de memória controlados por firmware. Quando o controlador falha, o disco some do sistema. A recuperação exige ferramentas específicas para cada controlador.",
    blockTitle: "Sinais comuns",
    items: ["SSD não aparece na BIOS ou aparece com capacidade errada", "Notebook não inicia depois de atualização ou queda de energia", "Arquivos apagados (o TRIM pode apagá-los de vez: aja rápido)"],
    aside: {
      title: "Aja rápido",
      text: "Desligue o equipamento. Em SSD, cada minuto ligado pode reduzir a chance de recuperar arquivos apagados.",
      cta: { label: "Falar agora", href: wa(), external: true },
    },
  },
  {
    id: "pendrive", icon: "usb", label: "Pendrive e cartão", sub: "SD, microSD, celular",
    title: "Pendrive, cartão de memória e celular",
    intro: "Recuperamos fotos, vídeos e documentos de pendrives, cartões SD e microSD, Memory Stick e chips de memória, inclusive com conector quebrado ou placa danificada.",
    blockTitle: "Sinais comuns",
    items: ["\"Insira um disco\" ou \"o cartão precisa ser formatado\"", "Pendrive entortado ou com conector solto", "Fotos que sumiram da câmera ou do celular"],
    aside: {
      title: "Cuidados",
      steps: ["Não formate o cartão.", "Não grave novas fotos nele.", "Guarde o cartão ou pendrive em local seco."],
      cta: { label: "Enviar meu cartão", href: "#envio" },
    },
  },
  {
    id: "bitlocker", icon: "key", label: "BitLocker", sub: "Discos criptografados",
    title: "BitLocker e criptografia",
    intro: "Discos protegidos com BitLocker, VeraCrypt e outras criptografias podem ficar inacessíveis por falha física, corrupção ou perda da chave. Trabalhamos com a chave de recuperação fornecida pelo cliente para reconstruir o volume.",
    blockTitle: "O que você precisa",
    items: ["A chave de recuperação ou senha do volume", "O disco original, sem tentativas de reparo"],
    aside: {
      title: "Sigilo",
      text: "Seus dados e chaves são tratados com total confidencialidade.",
      cta: { label: "Falar com um técnico", href: "#contato" },
    },
  },
  {
    id: "deletados", icon: "trash", label: "Apagados e formatados", sub: "Exclusão acidental",
    title: "Arquivos apagados e discos formatados",
    intro: "Apagou sem querer, formatou o disco errado ou reinstalou o sistema? Na maioria dos casos os dados ainda estão lá, desde que não tenham sido sobrescritos.",
    blockTitle: "O que fazer",
    items: ["Pare de usar o disco imediatamente", "Não instale programas nele", "Fale com a gente para avaliar"],
    aside: {
      title: "Você confere antes",
      text: "Depois de recuperar, você confere os arquivos online ou no nosso escritório antes de pagar.",
      cta: { label: "Começar agora", href: "#envio" },
    },
  },
  {
    id: "legado", icon: "floppy", label: "Mídias antigas", sub: "Disquete, Zip, Jaz",
    title: "Mídias antigas",
    intro: "Ainda recuperamos dados de disquetes, Zip Drive, Jaz Drive e HDs antigos (IDE). Ótimo para recuperar documentos e fotos de família guardados há anos.",
    blockTitle: "O que atendemos",
    items: ["Disquetes", "Zip Drive e Jaz Drive", "HDs antigos (IDE)"],
    aside: {
      title: "Achou uma caixa de disquetes?",
      text: "Guarde em local seco e longe de ímãs até falar com a gente.",
      cta: { label: "Consulte a gente", href: "#contato" },
    },
  },
];

export default function ProblemTabs() {
  const [current, setCurrent] = useState(PROBLEMS[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelsRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // troca automática: liga sozinha e para de vez quando o visitante escolhe uma aba
  const [auto, setAuto] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const running = auto && !reduced;
  const paused = hovered || focused || !visible;

  const next = () => {
    if (document.documentElement.classList.contains("a11y-motion")) return;
    setCurrent((c) => PROBLEMS[(PROBLEMS.findIndex((p) => p.id === c) + 1) % PROBLEMS.length].id);
  };

  // respeita "reduzir movimento" do sistema
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // só anda quando a seção está na tela
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !("IntersectionObserver" in window)) return setVisible(true);
    const obs = new IntersectionObserver(([en]) => setVisible(en.isIntersecting), { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const select = (id: string, opts: { focus?: boolean; scroll?: boolean } = {}) => {
    setAuto(false);
    setCurrent(id);
    if (opts.focus) tabRefs.current[id]?.focus();
    if (opts.scroll && window.innerWidth <= 1020) panelsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // aberto pelos cards de serviço e pelo rodapé
  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (PROBLEMS.some((p) => p.id === id)) {
        setAuto(false);
        setCurrent(id);
      }
    };
    window.addEventListener("hhd:open-tab", onOpen);
    return () => window.removeEventListener("hhd:open-tab", onOpen);
  }, []);

  // navegação por teclado (padrão WAI-ARIA de abas)
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = PROBLEMS.length;
    const map: Record<string, number> = { ArrowRight: (i + 1) % n, ArrowDown: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, ArrowUp: (i - 1 + n) % n, Home: 0, End: n - 1 };
    if (e.key in map) {
      e.preventDefault();
      select(PROBLEMS[map[e.key]].id, { focus: true });
    }
  };

  return (
    <section className="section section-alt" id="problemas" ref={sectionRef}>
      <div className="container">
        <header className="section-head reveal">
          <span className="eyebrow">Entenda o seu caso</span>
          <h2>Sintomas, cuidados e como recuperamos</h2>
          <p>Cada problema pede um tratamento diferente. Veja o que fazer (e o que não fazer) enquanto fala com a gente.</p>
        </header>

        {!reduced && (
          <div className="tabs-auto reveal">
            <button type="button" className="tabs-auto-btn" aria-pressed={!auto} onClick={() => setAuto((a) => !a)}>
              {auto ? (
                <><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" /></svg> Pausar troca automática</>
              ) : (
                <><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor" /></svg> Trocar automaticamente</>
              )}
            </button>
          </div>
        )}

        <div
          className="tabs reveal"
          data-paused={running && paused ? "" : undefined}
          style={{ "--tab-time": `${AUTO_SECONDS}s` } as CSSProperties}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setFocused(false)}
        >
          <div className="tablist" role="tablist" aria-label="Tipos de problema">
            {PROBLEMS.map((p, i) => {
              const selected = p.id === current;
              return (
                <button
                  key={p.id}
                  ref={(el) => { tabRefs.current[p.id] = el; }}
                  role="tab"
                  id={`tab-${p.id}`}
                  aria-controls={`panel-${p.id}`}
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(p.id, { scroll: true })}
                  onKeyDown={(e) => onKeyDown(e, i)}
                >
                  <span className="tab-icon"><Icon name={p.icon} /></span>
                  <span className="tab-text"><b>{p.label}</b><small>{p.sub}</small></span>
                  {selected && running && <span className="tab-progress" aria-hidden="true" onAnimationEnd={next} />}
                </button>
              );
            })}
          </div>

          <div className="tabpanels" ref={panelsRef}>
            {PROBLEMS.map((p) => (
              <div key={p.id} className="tabpanel" role="tabpanel" id={`panel-${p.id}`} aria-labelledby={`tab-${p.id}`} hidden={p.id !== current}>
                <div className="panel-grid">
                  <div className="panel-main">
                    <h3>{p.title}</h3>
                    <p>{p.intro}</p>
                    <div className="panel-block">
                      <h4>{p.blockTitle}</h4>
                      <ul className="list-check">
                        {p.items.map((it) => <li key={it}>{it}</li>)}
                      </ul>
                    </div>
                  </div>
                  <aside className={`panel-aside${p.aside.danger ? " danger" : ""}`}>
                    <h4>{p.aside.title}</h4>
                    {p.aside.text && <p>{p.aside.text}</p>}
                    {p.aside.steps && (
                      <ol>{p.aside.steps.map((s, k) => <li key={k}>{s}</li>)}</ol>
                    )}
                    <a
                      className={`btn ${p.aside.cta.danger ? "btn-danger" : "btn-primary"} btn-block`}
                      href={p.aside.cta.href}
                      {...(p.aside.cta.external ? { target: "_blank", rel: "noopener" } : {})}
                    >
                      {p.aside.cta.label}
                    </a>
                  </aside>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
