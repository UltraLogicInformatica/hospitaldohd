"use client";

import { useEffect } from "react";
import { FOUNDED } from "@/lib/site";

/**
 * Animações de rolagem (CSS puro + IntersectionObserver):
 * - elementos .reveal aparecem ao entrar na tela, em cascata
 * - números [data-count] contam até o valor
 * - barra de progresso do RAID anima quando a seção aparece
 * - brilho que segue o mouse nos cards
 */
export default function Effects({ locale }: { locale: string }) {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = () => root.classList.contains("a11y-motion") || matchMedia("(prefers-reduced-motion: reduce)").matches;

    // anos de experiência sempre atualizados
    const years = new Date().getFullYear() - FOUNDED;
    const yearsEl = document.getElementById("yearsExp");
    if (yearsEl) {
      yearsEl.dataset.count = String(years);
      yearsEl.textContent = `${years}${yearsEl.dataset.suffix ?? ""}`;
    }

    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    reveals.forEach((el) => {
      const sibs = Array.from(el.parentElement?.children ?? []).filter((c) => c.classList.contains("reveal"));
      const idx = sibs.indexOf(el);
      if (idx > 0) el.style.setProperty("--d", `${Math.min(idx * 0.09, 0.5)}s`);
    });

    const countUp = (el: HTMLElement) => {
      if (reduced()) return;
      const target = parseInt(el.dataset.count || "0", 10);
      const pre = el.dataset.prefix || "";
      const suf = el.dataset.suffix || "";
      const dur = 1600;
      let t0: number | null = null;
      const step = (t: number) => {
        if (t0 === null) t0 = t;
        const p = Math.min(1, (t - t0) / dur);
        const v = Math.round(target * (1 - Math.pow(1 - p, 3)));
        el.textContent = pre + v.toLocaleString(locale) + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const cleanups: (() => void)[] = [];

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (!en.isIntersecting) return;
            const el = en.target as HTMLElement;
            el.classList.add("visible");
            el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
            io.unobserve(el);
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
      );
      reveals.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());

      const servers = document.querySelector(".servers");
      if (servers) {
        const so = new IntersectionObserver(
          (en) => {
            if (en[0].isIntersecting) {
              servers.classList.add("in-view");
              so.disconnect();
            }
          },
          { threshold: 0.3 }
        );
        so.observe(servers);
        cleanups.push(() => so.disconnect());
      }
    } else {
      reveals.forEach((el) => el.classList.add("visible"));
    }

    const cards = Array.from(document.querySelectorAll<HTMLElement>(".card"));
    const onMove = (e: PointerEvent) => {
      const c = e.currentTarget as HTMLElement;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    cards.forEach((c) => c.addEventListener("pointermove", onMove));
    cleanups.push(() => cards.forEach((c) => c.removeEventListener("pointermove", onMove)));

    return () => cleanups.forEach((fn) => fn());
  }, [locale]);

  return null;
}
