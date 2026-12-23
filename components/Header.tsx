"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { PHONES, TEL, WHATSAPP_SECOND, wa } from "@/lib/site";
import { LOCALES, LOCALE_NAMES, localePath, type Dict, type Locale } from "@/lib/i18n";

type Theme = "light" | "dark";
type A11yKey = "contrast" | "motion" | "links" | "dyslexia";
type Prefs = Partial<Record<A11yKey, boolean>> & { font?: number };

const PREFS_KEY = "hhd-prefs";
const A11Y_KEYS: A11yKey[] = ["contrast", "motion", "links", "dyslexia"];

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

export default function Header({ t, lang }: { t: Dict["header"]; lang: Locale }) {
  // O site sempre começa no tema claro; o escuro é opcional (não fica salvo).
  const [theme, setTheme] = useState<Theme>("light");
  const [prefs, setPrefs] = useState<Prefs>({});
  const [panelOpen, setPanelOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [langOpen, setLangOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const a11yBtnRef = useRef<HTMLButtonElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  // carrega preferências de acessibilidade
  useEffect(() => setPrefs(loadPrefs()), []);

  // aplica tema
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // aplica acessibilidade
  useEffect(() => {
    const root = document.documentElement;
    A11Y_KEYS.forEach((key) => root.classList.toggle(`a11y-${key}`, !!prefs[key]));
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

  // fecha o seletor de idioma com Esc ou clique fora
  useEffect(() => {
    if (!langOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangOpen(false);
        langRef.current?.querySelector<HTMLElement>("button")?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!langRef.current?.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [langOpen]);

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
          <a href="#topo" className="brand" aria-label={t.home}>
            <img src="/mascote-recorte.png" alt="" width={387} height={300} className="brand-mascot" />
            <img src="/logo.png" alt="Hospital do HD®" width={816} height={128} className="brand-logo" />
          </a>

          <div className="header-contacts" aria-label={t.contacts}>
            <a className="hc hc-main" href={wa(t.waMsg)} target="_blank" rel="noopener">
              <span className="hc-icon"><Icon name="whats" /></span>
              <span className="hc-text"><small>{t.waMain}</small><b>{PHONES.whatsappMain}</b></span>
            </a>
            <a className="hc" href={wa(undefined, WHATSAPP_SECOND)} target="_blank" rel="noopener">
              <span className="hc-icon"><Icon name="whats" /></span>
              <span className="hc-text"><small>{t.wa}</small><b>{PHONES.whatsappSecond}</b></span>
            </a>
            <a className="hc hc-phone" href={TEL.fixo1}>
              <span className="hc-icon"><Icon name="phone" /></span>
              <span className="hc-text"><small>{t.landline}</small><b>{PHONES.fixo1}</b></span>
            </a>
          </div>

          <div className="header-tools">
            <div className="lang" ref={langRef}>
              <button
                className="icon-btn lang-btn"
                aria-label={`${t.language}: ${LOCALE_NAMES[lang].name}`}
                aria-expanded={langOpen}
                aria-controls="langMenu"
                title={t.language}
                onClick={() => setLangOpen((o) => !o)}
              >
                <Icon name="globe" /> <span>{LOCALE_NAMES[lang].short}</span>
              </button>
              <ul className="lang-menu" id="langMenu" hidden={!langOpen}>
                {LOCALES.map((l) => (
                  <li key={l}>
                    <a href={localePath(l)} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}>
                      <b>{LOCALE_NAMES[l].short}</b> {LOCALE_NAMES[l].name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <button
              ref={a11yBtnRef}
              className="icon-btn"
              aria-label={t.a11y}
              aria-expanded={panelOpen}
              aria-controls="a11yPanel"
              title={t.a11yTitle}
              onClick={() => setPanelOpen((o) => !o)}
            >
              <Icon name="a11y" />
            </button>
            <button
              className="icon-btn theme-btn"
              aria-label={dark ? t.themeToLight : t.themeToDark}
              aria-pressed={dark}
              title={t.themeTitle}
              onClick={toggleTheme}
            >
              <Icon name="sun" className="sun" />
              <Icon name="moon" className="moon" />
            </button>
            <button
              className="icon-btn menu-btn"
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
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
          <nav className={`nav${menuOpen ? " open" : ""}`} id="menu" aria-label={t.mainMenu}>
            <ul>
              {t.nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className={active === n.href ? "active" : undefined} onClick={() => setMenuOpen(false)}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="nav-mobile-extra">
              <a href="#envio" className="btn btn-primary" onClick={() => setMenuOpen(false)}>{t.sendMyDisk}</a>
              <p>
                {t.landlines}: <a href={TEL.fixo1}>{PHONES.fixo1}</a> · <a href={TEL.fixo2}>{PHONES.fixo2}</a> ·{" "}
                <a href={TEL.fixo3}>{PHONES.fixo3}</a>
              </p>
            </div>
          </nav>
          <div className="nav-right">
            <a href="#endereco" className="btn btn-white btn-sm nav-send"><Icon name="pin" /> {t.address}</a>
          </div>
          <div className="mobile-quick">
            <a href={wa()} target="_blank" rel="noopener"><Icon name="whats" /> {t.quick.wa}</a>
            <a href={TEL.fixo1}><Icon name="phone" /> {t.quick.call}</a>
            <a href="#envio"><Icon name="form" /> {t.quick.send}</a>
            <a href="#endereco"><Icon name="pin" /> {t.quick.address}</a>
          </div>
        </div>
      </div>

      {/* Painel de acessibilidade */}
      <div className="a11y-panel" id="a11yPanel" role="dialog" aria-label={t.a11yTitle} hidden={!panelOpen} ref={panelRef}>
        <div className="a11y-head">
          <strong>{t.a11yTitle}</strong>
          <button
            className="icon-btn icon-btn-sm"
            aria-label={t.panel.close}
            onClick={() => {
              setPanelOpen(false);
              a11yBtnRef.current?.focus();
            }}
          >
            ✕
          </button>
        </div>
        <div className="a11y-row">
          <span>{t.panel.fontSize}</span>
          <div className="a11y-font">
            <button aria-label={t.panel.smaller} onClick={() => changeFont(-0.1)}>A−</button>
            <output>{Math.round((prefs.font ?? 1) * 100)}%</output>
            <button aria-label={t.panel.bigger} onClick={() => changeFont(0.1)}>A+</button>
          </div>
        </div>
        {A11Y_KEYS.map((key) => (
          <label className="switch" key={key}>
            <input type="checkbox" checked={!!prefs[key]} onChange={(e) => updatePrefs({ ...prefs, [key]: e.target.checked })} />
            <span></span> {t.panel[key]}
          </label>
        ))}
        <label className="switch">
          <input type="checkbox" checked={dark} onChange={toggleTheme} />
          <span></span> {t.panel.dark}
        </label>
        <button className="btn btn-ghost btn-sm a11y-reset" onClick={resetAll}>{t.panel.reset}</button>
      </div>
    </header>
  );
}
