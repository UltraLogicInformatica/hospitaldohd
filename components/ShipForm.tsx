"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "./Icon";
import { ADDRESS, EMAIL, PHONES, wa } from "@/lib/site";
import type { Dict } from "@/lib/i18n";

function esc(s: string) {
  return s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string);
}

export default function ShipForm({ t }: { t: Dict["form"] }) {
  const STEPS = t.steps;
  const f = t.f;
  const AUTORIZACAO = t.authorization;
  const formRef = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [autNome, setAutNome] = useState("");
  const [autRg, setAutRg] = useState("");

  const last = step === STEPS.length - 1;

  // foca o primeiro campo ao trocar de etapa
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    formRef.current?.querySelector<HTMLElement>(`[data-step="${step}"] input, [data-step="${step}"] textarea`)?.focus({ preventScroll: true });
  }, [step]);

  function validStep(i: number) {
    const fs = formRef.current?.querySelector(`[data-step="${i}"]`);
    if (!fs) return true;
    const bad: HTMLInputElement[] = [];
    fs.querySelectorAll<HTMLInputElement>("[required]").forEach((f) => {
      const ok = f.type === "checkbox" ? f.checked : f.value.trim() !== "" && (f.type !== "email" || /.+@.+\..+/.test(f.value));
      f.classList.toggle("invalid", !ok);
      f.setAttribute("aria-invalid", String(!ok));
      if (!ok) bad.push(f);
    });
    if (bad.length) {
      setError(t.error);
      bad[0].focus();
      return false;
    }
    setError("");
    return true;
  }

  function next() {
    if (!validStep(step)) return;
    setStep((s) => s + 1);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validStep(step)) return;
    // Protótipo: aqui entra o envio para o e-mail ou sistema da empresa (ex.: uma API Route).
    setDone(true);
  }

  function value(name: string) {
    const form = formRef.current;
    if (!form) return "";
    const els = Array.from(form.querySelectorAll<HTMLInputElement>(`[name="${name}"]`));
    if (!els.length) return "";
    if (els[0].type === "checkbox" || els[0].type === "radio") return els.filter((x) => x.checked).map((x) => x.value).join(", ");
    return els[0].value;
  }

  // Monta a ficha (preenchida ou em branco) e abre a impressão
  function printSheet() {
    document.querySelector(".print-sheet")?.remove();
    const rows = (list: [string, string][]) =>
      list.map(([label, name]) => `<tr><td>${label}</td><td>${esc(value(name))}&nbsp;</td></tr>`).join("");
    const d = document.createElement("div");
    d.className = "print-sheet";
    d.innerHTML =
      `<h1>${t.sheet.title}</h1>` +
      `<div>${ADDRESS} · ${PHONES.whatsappMain} · ${EMAIL}</div>` +
      `<h2>${t.sheet.client}</h2><table>${rows([[f.nome, "nome"], [f.documento, "documento"], [f.ie, "ie"], [t.sheet.contact, "contato"], [f.tel, "tel"], [f.ramal, "ramal"], [f.cel, "cel"], [f.email, "email"]])}</table>` +
      `<h2>${t.sheet.address}</h2><table>${rows([[f.cep, "cep"], [f.endereco, "endereco"], [f.numero, "numero"], [f.complemento, "complemento"], [f.bairro, "bairro"], [f.cidade, "cidade"], [f.estado, "estado"], [f.pais, "pais"]])}</table>` +
      `<h2>${t.sheet.device}</h2><table>${rows([[t.sheet.type, "tipo"], [t.sheet.os, "so"], [f.marca, "marca"], [f.modelo, "modelo"], [t.sheet.folders, "pastas"], [f.quantidade, "quantidade"], [f.extensoes, "extensoes"], [f.ocorrido, "ocorrido"]])}</table>` +
      `<h2>${t.sheet.auth}</h2><p>${t.authPrefix} <b>${esc(value("aut_nome")) || "______________________________"}</b>, ${t.authRg} <b>${esc(value("aut_rg")) || "______________"}</b>, ${AUTORIZACAO}</p>` +
      `<div class="sign"><div>${t.sheet.place}</div><div>${t.sheet.signature}</div></div>`;
    document.body.appendChild(d);
    document.body.classList.add("printing");
    window.print();
  }

  useEffect(() => {
    const after = () => document.body.classList.remove("printing");
    window.addEventListener("afterprint", after);
    return () => window.removeEventListener("afterprint", after);
  }, []);

  return (
    <section className="section" id="envio">
      <div className="container">
        <header className="section-head reveal">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2>{t.title}</h2>
          <p>{t.intro}</p>
        </header>

        <form
          ref={formRef}
          className="ship-form reveal"
          noValidate
          onSubmit={onSubmit}
          onInput={(e) => {
            const t = e.target as HTMLInputElement;
            if (t.classList.contains("invalid")) t.classList.remove("invalid");
          }}
        >
          <ol className="form-progress" aria-hidden="true" hidden={done}>
            {STEPS.map((s, i) => (
              <li key={s} className={i === step ? "active" : i < step ? "done" : undefined}>
                <span>{i + 1}</span> {s}
              </li>
            ))}
          </ol>

          <fieldset className={`form-step${step === 0 && !done ? " active" : ""}`} data-step="0">
            <legend>{STEPS[0]}</legend>
            <div className="grid g-2">
              <label>{f.nome} *<input name="nome" required autoComplete="name" /></label>
              <label>{f.documento} *<input name="documento" required inputMode="numeric" /></label>
              <label>{f.ie}<input name="ie" /></label>
              <label>{f.contato}<input name="contato" /></label>
              <label>{f.tel}<input name="tel" type="tel" autoComplete="tel" /></label>
              <label>{f.ramal}<input name="ramal" inputMode="numeric" /></label>
              <label>{f.cel} *<input name="cel" type="tel" required /></label>
              <label>{f.email} *<input name="email" type="email" required autoComplete="email" /></label>
            </div>
          </fieldset>

          <fieldset className={`form-step${step === 1 && !done ? " active" : ""}`} data-step="1">
            <legend>{STEPS[1]}</legend>
            <div className="grid g-3">
              <label>{f.cep}<input name="cep" inputMode="numeric" autoComplete="postal-code" /></label>
              <label className="span-2">{f.endereco}<input name="endereco" autoComplete="address-line1" /></label>
              <label>{f.numero}<input name="numero" /></label>
              <label>{f.complemento}<input name="complemento" /></label>
              <label>{f.bairro}<input name="bairro" /></label>
              <label>{f.cidade}<input name="cidade" autoComplete="address-level2" /></label>
              <label>{f.estado}<input name="estado" autoComplete="address-level1" /></label>
              <label>{f.pais}<input name="pais" defaultValue={t.defaultCountry} autoComplete="country-name" /></label>
            </div>
          </fieldset>

          <fieldset className={`form-step${step === 2 && !done ? " active" : ""}`} data-step="2">
            <legend>{STEPS[2]}</legend>
            <p className="field-title">{t.typeTitle}</p>
            <div className="chips" role="group" aria-label={t.typeTitle}>
              {t.types.map((t) => (
                <label className="chip" key={t}><input type="radio" name="tipo" value={t} /><span>{t}</span></label>
              ))}
            </div>
            <p className="field-title">{t.osTitle}</p>
            <div className="chips" role="group" aria-label={t.osTitle}>
              {t.os.map((t) => (
                <label className="chip" key={t}><input type="checkbox" name="so" value={t} /><span>{t}</span></label>
              ))}
            </div>
            <div className="grid g-2">
              <label>{f.marca}<input name="marca" /></label>
              <label>{f.modelo}<input name="modelo" /></label>
            </div>
            <p className="field-title">{t.filesTitle}</p>
            <div className="grid g-3">
              <label>{f.pastas}<input name="pastas" /></label>
              <label>{f.quantidade}<input name="quantidade" placeholder={t.qtyPh} /></label>
              <label>{f.extensoes}<input name="extensoes" placeholder={t.extPh} /></label>
            </div>
            <label>{f.ocorrido}<textarea name="ocorrido" rows={4} /></label>
          </fieldset>

          <fieldset className={`form-step${step === 3 && !done ? " active" : ""}`} data-step="3">
            <legend>{STEPS[3]}</legend>
            <div className="grid g-2">
              <label>{f.autNome} *<input name="aut_nome" required value={autNome} onChange={(e) => setAutNome(e.target.value)} /></label>
              <label>{f.autRg} *<input name="aut_rg" required value={autRg} onChange={(e) => setAutRg(e.target.value)} /></label>
            </div>
            <div className="terms">
              <p>{t.authPrefix} <b>{autNome || "________"}</b>, {t.authRg} <b>{autRg || "________"}</b>, {AUTORIZACAO}</p>
            </div>
            <label className="check"><input type="checkbox" name="aceite" required /> {t.agree} *</label>
            <label className="check"><input type="checkbox" name="lgpd" required /> {t.lgpd} *</label>
          </fieldset>

          {error && <p className="form-error" role="alert">{error}</p>}

          {!done && (
            <div className="form-nav">
              <button type="button" className="btn btn-ghost" disabled={step === 0} onClick={() => { setError(""); setStep((s) => s - 1); }}>{t.back}</button>
              <button type="button" className="btn btn-ghost" data-print onClick={printSheet}><Icon name="print" /> {t.print}</button>
              {!last && <button type="button" className="btn btn-primary" onClick={next}>{t.next}</button>}
              {last && <button type="submit" className="btn btn-primary">{t.submit}</button>}
            </div>
          )}

          {done && (
            <div className="form-success">
              <div className="success-icon">✓</div>
              <h3>{t.doneTitle}</h3>
              <p>{t.doneText}<br /><b>{ADDRESS}</b></p>
              <div className="hero-ctas center">
                <button type="button" className="btn btn-primary" onClick={printSheet}><Icon name="print" /> {t.print}</button>
                <a className="btn btn-outline" href={wa(t.notifyMsg)} target="_blank" rel="noopener">{t.notify}</a>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
