"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Icon, type IconName } from "./Icon";
import { Rich } from "./Rich";
import { wa } from "@/lib/site";
import type { Dict } from "@/lib/i18n";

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
    text?: string;
    steps?: string[];
    cta: { label: string; href: string; external?: boolean; danger?: boolean };
  };
};

/** Tempo que cada problema fica na tela durante a troca automática (segundos). */
const AUTO_SECONDS = 8;

type T = Dict["problems"];
type Item = { label: string; sub: string; title: string; intro: string; items: string[]; blockTitle?: string; asideTitle?: string; steps?: string[]; text?: string; cta?: string; waMsg?: string };

// Ordem das abas, ícones e para onde cada botão leva. Os textos vêm do dicionário.
const META: { key: keyof T["items"]; id: string; icon: IconName; asideTitle?: (t: T) => string; danger?: boolean; href: (it: Item) => string; external?: boolean; cta?: (t: T) => string }[] = [
  { key: "ransomware", id: "ransomware", icon: "lock", danger: true, href: (it) => wa(it.waMsg), external: true },
  { key: "malware", id: "malware", icon: "bug", asideTitle: (t) => t.care, href: () => "#envio" },
  { key: "hd", id: "hd", icon: "hdd", asideTitle: (t) => t.important, danger: true, href: () => "#envio", cta: (t) => t.diag },
  { key: "hdExt", id: "hd-externo", icon: "hdd-ext", asideTitle: (t) => t.important, danger: true, href: () => "#envio", cta: (t) => t.diag },
  { key: "ssd", id: "ssd", icon: "chip", href: () => wa(), external: true },
  { key: "pendrive", id: "pendrive", icon: "usb", asideTitle: (t) => t.care, href: () => "#envio" },
  { key: "bitlocker", id: "bitlocker", icon: "key", href: () => "#contato" },
  { key: "deletados", id: "deletados", icon: "trash", href: () => "#envio" },
  { key: "legado", id: "legado", icon: "floppy", href: () => "#contato" },
];

function buildProblems(t: T): Problem[] {
  return META.map((m) => {
    const it = t.items[m.key] as Item;
    return {
      id: m.id, icon: m.icon, label: it.label, sub: it.sub, title: it.title, intro: it.intro,
      blockTitle: it.blockTitle ?? t.signs,
      items: it.items,
      aside: {
        title: m.asideTitle ? m.asideTitle(t) : it.asideTitle ?? "",
        danger: m.danger,
        text: it.text,
        steps: it.steps,
        cta: { label: m.cta ? m.cta(t) : it.cta ?? "", href: m.href(it), external: m.external, danger: m.key === "ransomware" },
      },
    };
  });
}

export default function ProblemTabs({ t }: { t: T }) {
  const PROBLEMS = useMemo(() => buildProblems(t), [t]);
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
          <span className="eyebrow">{t.eyebrow}</span>
          <h2>{t.title}</h2>
          <p>{t.intro}</p>
        </header>

        {!reduced && (
          <div className="tabs-auto reveal">
            <button type="button" className="tabs-auto-btn" aria-pressed={!auto} onClick={() => setAuto((a) => !a)}>
              {auto ? (
                <><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" /></svg> {t.pause}</>
              ) : (
                <><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor" /></svg> {t.play}</>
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
          <div className="tablist" role="tablist" aria-label={t.tablist}>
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
                    {p.aside.text && <p><Rich text={p.aside.text} /></p>}
                    {p.aside.steps && (
                      <ol>{p.aside.steps.map((s, k) => <li key={k}><Rich text={s} /></li>)}</ol>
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
