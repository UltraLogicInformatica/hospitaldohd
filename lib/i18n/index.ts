import { pt, type Dict } from "./pt";
import { en } from "./en";
import { es } from "./es";

export type { Dict };

export const LOCALES = ["pt", "en", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "pt";

const DICTS: Record<Locale, Dict> = { pt, en, es };

export const hasLocale = (l: string): l is Locale => (LOCALES as readonly string[]).includes(l);
export const getDictionary = (l: Locale): Dict => DICTS[l];

/** Endereço de cada idioma: o português fica na raiz do site. */
export const localePath = (l: Locale) => (l === DEFAULT_LOCALE ? "/" : `/${l}`);

/** Nomes que aparecem no seletor de idioma (sempre no próprio idioma). */
export const LOCALE_NAMES: Record<Locale, { short: string; name: string }> = {
  pt: { short: "PT", name: "Português" },
  en: { short: "EN", name: "English" },
  es: { short: "ES", name: "Español" },
};
