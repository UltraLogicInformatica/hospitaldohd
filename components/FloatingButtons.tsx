"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { wa } from "@/lib/site";
import type { Dict } from "@/lib/i18n";

export default function FloatingButtons({ t }: { t: Dict["fab"] }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a className="fab-whats" href={wa(t.waMsg)} target="_blank" rel="noopener" aria-label={t.label}>
        <Icon name="whats" />
        <span className="fab-label">{t.text}</span>
      </a>
      <button
        className={`to-top${showTop ? " show" : ""}`}
        aria-label={t.top}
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
