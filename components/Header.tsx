"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { HOURS, PHONES, TEL, WHATSAPP_SECOND, wa } from "@/lib/site";

type Theme = "light" | "dark";
type A11yKey = "contrast" | "motion" | "links" | "dyslexia";
type Prefs = Partial<Record<A11yKey, boolean>> & { font?: number };

const PREFS_KEY = "hhd-prefs";
const A11Y_OPTIONS: { key: A11yKey; label: string }[] = [
  { key: "contrast", label: "Alto contraste" },
  { key: "motion", label: "Reduzir animações" },
  { key: "links", label: "Destacar links" },
  { key: "dyslexia", label: "Fonte mais legível" },
];

const NAV = [
  { href: "#servicos", label: "Serviços" },
  { href: "#problemas", label: "Problemas" },
  { href: "#servidores", label: "Empresas" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#pagamento", label: "Pagamento" },
  { href: "#contato", label: "Contato" },
];

function loadPrefs(): Prefs {
  try {
    return JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
  } catch {
    return {};
  }
}
function savePrefs(p: Prefs) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(p));
  } catch {}
}

export default function Header() {
  // O site sempre começa no tema claro; o escuro é opcional (não fica salvo).
  const [theme, setTheme] = useState<Theme>("light");
  const [prefs, setPrefs] = useState<Prefs>({});
  const [panelOpen, setPanelOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const a11yBtnRef = useRef<HTMLButtonElement>(null);

  // carrega preferências de acessibilidade
  useEffect(() => setPrefs(loadPrefs()), []);

  // aplica tema
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // aplica acessibilidade
  useEffect(() => {
    const root = document.documentElement;
    A11Y_OPTIONS.forEach(({ key }) => root.classList.toggle(`a11y-${key}`, !!prefs[key]));
    root.style.setProperty("--font-scale", String(prefs.font ?? 1));
  }, [prefs]);

  const updatePrefs = (next: Prefs) => {
    setPrefs(next);
    savePrefs(next);
  };

  const changeFont = (delta: number) => {
    const current = prefs.font ?? 1;
    const font = Math.min(1.5, Math.max(0.85, Math.round((current + delta) * 100) / 100));
    updatePrefs({ ...prefs, font });
  };

  const resetAll = () => {
    updatePrefs({});
    setTheme("light");
  };

  // cabeçalho compacto ao rolar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // destaca o link da seção visível
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(`#${en.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  // fecha o painel com Esc ou clique fora
  useEffect(() => {
    if (!panelOpen) return;
    panelRef.current?.querySelector<HTMLElement>("button, input")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPanelOpen(false);
        a11yBtnRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !a11yBtnRef.current?.contains(t)) setPanelOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [panelOpen]);

  // trava a rolagem com o menu aberto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const dark = theme === "dark";
  const toggleTheme = () => setTheme(dark ? "light" : "dark");

  return (
    <header className={`header${scrolled ? " scrolled" : ""}`} id="topo">
      <div className="header-top">
        <div className="container header-top-inner">
          <a href="#topo" className="brand" aria-label="Hospital do HD, página inicial">
            <img src="/mascote-recorte.png" alt="" width={387} height={300} className="brand-mascot" />
            <img src="/logo.png" alt="Hospital do HD®" width={816} height={128} className="brand-logo" />
          </a>

          <div className="header-contacts" aria-label="Contato direto">
            <a className="hc hc-main" href={wa("Olá, gostaria de um diagnóstico grátis.")} target="_blank" rel="noopener">
              <span className="hc-icon"><Icon name="whats" /></span>
              <span className="hc-text"><small>WhatsApp principal</small><b>{PHONES.whatsappMain}</b></span>
            </a>
            <a className="hc" href={wa(undefined, WHATSAPP_SECOND)} target="_blank" rel="noopener">
              <span className="hc-icon"><Icon name="whats" /></span>
              <span className="hc-text"><small>WhatsApp</small><b>{PHONES.whatsappSecond}</b></span>
            </a>
            <a className="hc hc-phone" href={TEL.fixo1}>
              <span className="hc-icon"><Icon name="phone" /></span>
              <span className="hc-text"><small>Telefone fixo</small><b>{PHONES.fixo1}</b></span>
            </a>
          </div>

          <div className="header-tools">
            <button
              ref={a11yBtnRef}
              className="icon-btn"
              aria-label="Opções de acessibilidade"
              aria-expanded={panelOpen}
              aria-controls="a11yPanel"
              title="Acessibilidade"
              onClick={() => setPanelOpen((o) => !o)}
            >
              <Icon name="a11y" />
            </button>
            <button
              className="icon-btn theme-btn"
              aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"}
              aria-pressed={dark}
              title="Tema claro / escuro"
              onClick={toggleTheme}
            >
              <Icon name="sun" className="sun" />
              <Icon name="moon" className="moon" />
            </button>
            <button
              className="icon-btn menu-btn"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              aria-controls="menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </div>

      <div className="header-nav">
        <div className="container header-nav-inner">
          <nav className={`nav${menuOpen ? " open" : ""}`} id="menu" aria-label="Menu principal">
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className={active === n.href ? "active" : undefined} onClick={() => setMenuOpen(false)}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="nav-mobile-extra">
              <a href="#envio" className="btn btn-primary" onClick={() => setMenuOpen(false)}>Enviar meu disco</a>
              <p><Icon name="clock" /> {HOURS}</p>
              <p>
                Fixos: <a href={TEL.fixo1}>{PHONES.fixo1}</a> · <a href={TEL.fixo2}>{PHONES.fixo2}</a> ·{" "}
                <a href={TEL.fixo3}>{PHONES.fixo3}</a>
              </p>
            </div>
          </nav>
          <div className="nav-right">
            <span className="nav-hours"><Icon name="clock" /> {HOURS}</span>
            <a href="#envio" className="btn btn-white btn-sm nav-send"><Icon name="form" /> Enviar disco</a>
          </div>
          <div className="mobile-quick">
            <a href={wa()} target="_blank" rel="noopener"><Icon name="whats" /> WhatsApp</a>
            <a href={TEL.fixo1}><Icon name="phone" /> Ligar</a>
            <a href="#envio"><Icon name="form" /> Enviar disco</a>
          </div>
        </div>
      </div>

      {/* Painel de acessibilidade */}
      <div className="a11y-panel" id="a11yPanel" role="dialog" aria-label="Acessibilidade" hidden={!panelOpen} ref={panelRef}>
        <div className="a11y-head">
          <strong>Acessibilidade</strong>
          <button
            className="icon-btn icon-btn-sm"
            aria-label="Fechar painel de acessibilidade"
            onClick={() => {
              setPanelOpen(false);
              a11yBtnRef.current?.focus();
            }}
          >
            ✕
          </button>
        </div>
        <div className="a11y-row">
          <span>Tamanho do texto</span>
          <div className="a11y-font">
            <button aria-label="Diminuir texto" onClick={() => changeFont(-0.1)}>A−</button>
            <output>{Math.round((prefs.font ?? 1) * 100)}%</output>
            <button aria-label="Aumentar texto" onClick={() => changeFont(0.1)}>A+</button>
          </div>
        </div>
        {A11Y_OPTIONS.map(({ key, label }) => (
          <label className="switch" key={key}>
            <input type="checkbox" checked={!!prefs[key]} onChange={(e) => updatePrefs({ ...prefs, [key]: e.target.checked })} />
            <span></span> {label}
          </label>
        ))}
        <label className="switch">
          <input type="checkbox" checked={dark} onChange={toggleTheme} />
          <span></span> Tema escuro
        </label>
        <button className="btn btn-ghost btn-sm a11y-reset" onClick={resetAll}>Restaurar padrão</button>
      </div>
    </header>
  );
}
