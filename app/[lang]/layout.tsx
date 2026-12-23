import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/inter";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "../globals.css";
import { IconSprite } from "@/components/Icon";
import { LOCALES, getDictionary, hasLocale, localePath } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: localePath(lang),
      languages: {
        "pt-BR": localePath("pt"),
        en: localePath("en"),
        es: localePath("es"),
        "x-default": localePath("pt"),
      },
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// Roda antes da página aparecer: o site sempre abre no tema claro e
// reaplica as opções de acessibilidade salvas (evita "piscar").
const prePaint = `(function(){try{var r=document.documentElement;r.classList.add('js');r.setAttribute('data-theme','light');
var p=JSON.parse(localStorage.getItem('hhd-prefs')||'{}');if(p.font)r.style.setProperty('--font-scale',p.font);
['contrast','motion','dyslexia','links'].forEach(function(k){if(p[k])r.classList.add('a11y-'+k)});}catch(e){}})();`;

export default async function RootLayout({ children, params }: Props & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <html lang={t.htmlLang} data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prePaint }} />
      </head>
      <body>
        <a className="skip-link" href="#conteudo">{t.skip}</a>
        {children}
        <IconSprite />
      </body>
    </html>
  );
}
