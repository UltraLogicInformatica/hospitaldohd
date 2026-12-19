"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "./Icon";
import { ADDRESS, EMAIL, PHONES, wa } from "@/lib/site";

const STEPS = ["Seus dados", "Endereço", "Equipamento", "Autorização"];
const TIPOS = ["HD interno (desktop / notebook)", "HD externo", "SSD / NVMe", "Servidor / RAID", "Pendrive / Cartão", "Outro"];
const SISTEMAS = ["Windows", "DOS", "Linux", "Mac", "Unix", "Outros"];
const AUTORIZACAO =
  "autorizo a recuperação de dados e a abertura do hard disk, caso seja necessário: verificação de risco (platter), troca de cabeça, motor danificado. O Hospital do HD não se responsabiliza por falta de dados, HD enviado errado pelo cliente, abertura de HD para verificação, dados sobrescritos, vírus, falta de backup, falha mecânica, HD com lacre rompido e garantia do fabricante.";

function esc(s: string) {
  return s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string);
}

export default function ShipForm() {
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
      setError("Preencha os campos obrigatórios marcados com * para continuar.");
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
      `<h1>Hospital do HD® · Ficha de envio de equipamento</h1>` +
      `<div>${ADDRESS} · ${PHONES.whatsappMain} · ${EMAIL}</div>` +
      `<h2>Cliente</h2><table>${rows([["Nome / Empresa", "nome"], ["CNPJ / CPF", "documento"], ["Inscrição estadual", "ie"], ["Contato", "contato"], ["Telefone", "tel"], ["Ramal", "ramal"], ["Celular", "cel"], ["E-mail", "email"]])}</table>` +
      `<h2>Endereço</h2><table>${rows([["CEP", "cep"], ["Endereço", "endereco"], ["Número", "numero"], ["Complemento", "complemento"], ["Bairro", "bairro"], ["Cidade", "cidade"], ["Estado", "estado"], ["País", "pais"]])}</table>` +
      `<h2>Equipamento</h2><table>${rows([["Tipo", "tipo"], ["Sistema operacional", "so"], ["Marca", "marca"], ["Modelo", "modelo"], ["Pastas", "pastas"], ["Quantidade de dados", "quantidade"], ["Arquivos / extensões", "extensoes"], ["O que aconteceu", "ocorrido"]])}</table>` +
      `<h2>Autorização</h2><p>Eu, <b>${esc(value("aut_nome")) || "______________________________"}</b>, RG <b>${esc(value("aut_rg")) || "______________"}</b>, ${AUTORIZACAO}</p>` +
      `<div class="sign"><div>Local e data</div><div>Assinatura do cliente</div></div>`;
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
          <span className="eyebrow">Ficha de envio</span>
          <h2>Envie seu equipamento</h2>
          <p>Preencha online e imprima para enviar junto com o equipamento pelos Correios ou transportadora, ou entregar no nosso escritório.</p>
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
            <legend>Seus dados</legend>
            <div className="grid g-2">
              <label>Nome / Empresa *<input name="nome" required autoComplete="name" /></label>
              <label>CNPJ / CPF *<input name="documento" required inputMode="numeric" /></label>
              <label>Inscrição estadual<input name="ie" /></label>
              <label>Pessoa de contato<input name="contato" /></label>
              <label>Telefone<input name="tel" type="tel" autoComplete="tel" /></label>
              <label>Ramal<input name="ramal" inputMode="numeric" /></label>
              <label>Celular / WhatsApp *<input name="cel" type="tel" required /></label>
              <label>E-mail *<input name="email" type="email" required autoComplete="email" /></label>
            </div>
          </fieldset>

          <fieldset className={`form-step${step === 1 && !done ? " active" : ""}`} data-step="1">
            <legend>Endereço</legend>
            <div className="grid g-3">
              <label>CEP<input name="cep" inputMode="numeric" autoComplete="postal-code" /></label>
              <label className="span-2">Endereço<input name="endereco" autoComplete="address-line1" /></label>
              <label>Nº<input name="numero" /></label>
              <label>Complemento<input name="complemento" /></label>
              <label>Bairro<input name="bairro" /></label>
              <label>Cidade<input name="cidade" autoComplete="address-level2" /></label>
              <label>Estado<input name="estado" autoComplete="address-level1" /></label>
              <label>País<input name="pais" defaultValue="Brasil" autoComplete="country-name" /></label>
            </div>
          </fieldset>

          <fieldset className={`form-step${step === 2 && !done ? " active" : ""}`} data-step="2">
            <legend>Equipamento</legend>
            <p className="field-title">Tipo de equipamento</p>
            <div className="chips" role="group" aria-label="Tipo de equipamento">
              {TIPOS.map((t) => (
                <label className="chip" key={t}><input type="radio" name="tipo" value={t} /><span>{t}</span></label>
              ))}
            </div>
            <p className="field-title">Sistema operacional</p>
            <div className="chips" role="group" aria-label="Sistema operacional">
              {SISTEMAS.map((t) => (
                <label className="chip" key={t}><input type="checkbox" name="so" value={t} /><span>{t}</span></label>
              ))}
            </div>
            <div className="grid g-2">
              <label>Marca do equipamento<input name="marca" /></label>
              <label>Modelo do equipamento<input name="modelo" /></label>
            </div>
            <p className="field-title">Arquivos mais importantes a serem recuperados</p>
            <div className="grid g-3">
              <label>Pastas<input name="pastas" /></label>
              <label>Quantidade de dados<input name="quantidade" placeholder="ex.: 500 GB" /></label>
              <label>Arquivos / extensões<input name="extensoes" placeholder="ex.: .docx, .jpg, .xml" /></label>
            </div>
            <label>Conte um pouco o que aconteceu com o equipamento<textarea name="ocorrido" rows={4} /></label>
          </fieldset>

          <fieldset className={`form-step${step === 3 && !done ? " active" : ""}`} data-step="3">
            <legend>Autorização</legend>
            <div className="grid g-2">
              <label>Nome completo *<input name="aut_nome" required value={autNome} onChange={(e) => setAutNome(e.target.value)} /></label>
              <label>RG *<input name="aut_rg" required value={autRg} onChange={(e) => setAutRg(e.target.value)} /></label>
            </div>
            <div className="terms">
              <p>Eu, <b>{autNome || "________"}</b>, RG <b>{autRg || "________"}</b>, {AUTORIZACAO}</p>
            </div>
            <label className="check"><input type="checkbox" name="aceite" required /> Li e concordo com a autorização acima. *</label>
            <label className="check"><input type="checkbox" name="lgpd" required /> Concordo com o uso dos meus dados para o atendimento, conforme a LGPD. *</label>
          </fieldset>

          {error && <p className="form-error" role="alert">{error}</p>}

          {!done && (
            <div className="form-nav">
              <button type="button" className="btn btn-ghost" disabled={step === 0} onClick={() => { setError(""); setStep((s) => s - 1); }}>← Voltar</button>
              <button type="button" className="btn btn-ghost" data-print onClick={printSheet}><Icon name="print" /> Imprimir ficha</button>
              {!last && <button type="button" className="btn btn-primary" onClick={next}>Continuar →</button>}
              {last && <button type="submit" className="btn btn-primary">Enviar ficha</button>}
            </div>
          )}

          {done && (
            <div className="form-success">
              <div className="success-icon">✓</div>
              <h3>Ficha preenchida!</h3>
              <p>Imprima e envie junto com o equipamento para:<br /><b>{ADDRESS}</b></p>
              <div className="hero-ctas center">
                <button type="button" className="btn btn-primary" onClick={printSheet}><Icon name="print" /> Imprimir ficha</button>
                <a className="btn btn-outline" href={wa("Olá, preenchi a ficha de envio no site.")} target="_blank" rel="noopener">Avisar pelo WhatsApp</a>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
