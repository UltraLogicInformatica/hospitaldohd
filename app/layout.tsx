import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "./globals.css";
import { IconSprite } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Hospital do HD® | Recuperação de dados em São Paulo desde 1997",
  description:
    "Recuperação de dados de HD interno (desktop e notebook), HD externo, SSD, servidores, RAID, pendrive, cartão de memória e ransomware em São Paulo. Diagnóstico grátis e você só paga se recuperarmos os dados.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// Roda antes da página aparecer: o site sempre abre no tema claro e
// reaplica as opções de acessibilidade salvas (evita "piscar").
const prePaint = `(function(){try{var r=document.documentElement;r.classList.add('js');r.setAttribute('data-theme','light');
var p=JSON.parse(localStorage.getItem('hhd-prefs')||'{}');if(p.font)r.style.setProperty('--font-scale',p.font);
['contrast','motion','dyslexia','links'].forEach(function(k){if(p[k])r.classList.add('a11y-'+k)});}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prePaint }} />
      </head>
      <body>
        <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
        {children}
        <IconSprite />
      </body>
    </html>
  );
}
