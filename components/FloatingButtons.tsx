"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { wa } from "@/lib/site";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a className="fab-whats" href={wa("Olá, gostaria de obter informações sobre o Hospital do HD.")} target="_blank" rel="noopener" aria-label="Falar no WhatsApp">
        <Icon name="whats" />
        <span className="fab-label">Fale com a gente</span>
      </a>
      <button
        className={`to-top${showTop ? " show" : ""}`}
        aria-label="Voltar ao topo"
        onClick={() => {
          window.scrollTo({ top: 0 });
          document.querySelector<HTMLElement>(".brand")?.focus();
        }}
      >
        ↑
      </button>
    </>
  );
}
