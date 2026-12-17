// Dados de contato e helpers usados em todo o site.

export const WHATSAPP_MAIN = "5511997422124";
export const WHATSAPP_SECOND = "5511972125830";

export const PHONES = {
  whatsappMain: "(11) 99742-2124",
  whatsappSecond: "(11) 97212-5830",
  fixo1: "(11) 3104-0392",
  fixo2: "(11) 3295-6729",
  fixo3: "(11) 2855-6272",
};

export const TEL = {
  fixo1: "tel:+551131040392",
  fixo2: "tel:+551132956729",
  fixo3: "tel:+551128556272",
};

export const EMAIL = "suporte@hospitaldohd.com.br";
export const ADDRESS = "Rua Maria Paula, 123 – Cj. 33, Bela Vista, São Paulo – SP, CEP 01319-001";
export const HOURS = "Seg–Sex 9h–18h · Sáb 9h–13h";
export const FOUNDED = 1997;

/** Link do WhatsApp com mensagem pronta. */
export function wa(text?: string, phone: string = WHATSAPP_MAIN) {
  return `https://wa.me/${phone}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

/** Abre uma aba da seção "Problemas" (usado pelos cards de serviço e pelo rodapé). */
export function openProblemTab(id: string) {
  window.dispatchEvent(new CustomEvent("hhd:open-tab", { detail: id }));
}
