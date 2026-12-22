"use client";

import { useLayoutEffect } from "react";

const STAGGER_MS = 50;
const MAX_DELAY_MS = 240;
const CLEANUP_MS = 1800;

export function useScrollReveal() {
  useLayoutEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal-pending]").forEach((element) => {
        element.removeAttribute("data-reveal-pending");
      });
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    const timers: number[] = [];
    const originalInert = new Map<HTMLElement, boolean>();

    function reset(element: HTMLElement) {
      element.removeAttribute("data-reveal-pending");
      delete element.dataset.revealState;
      element.style.removeProperty("--reveal-delay");
      const wasInert = originalInert.get(element);
      if (wasInert !== undefined) element.inert = wasInert;
      originalInert.delete(element);
    }

    for (const element of elements) {
      // Elementos já visíveis na tela ao montar (ex.: ao trocar de página)
      // aparecem na hora, sem esconder/reanimar. Só o que está abaixo da dobra
      // é escondido para animar quando entra na tela ao rolar.
      const rect = element.getBoundingClientRect();
      const naTela = rect.bottom > 0 && rect.top < window.innerHeight;
      if (naTela || element.contains(document.activeElement)) {
        reset(element);
        continue;
      }
      originalInert.set(element, element.inert);
      element.inert = true;
      const siblings = Array.from(element.parentElement?.children ?? []).filter(
        (child) => child.hasAttribute("data-reveal"),
      );
      const delay = Math.min(
        siblings.indexOf(element) * STAGGER_MS,
        MAX_DELAY_MS,
      );
      element.style.setProperty("--reveal-delay", `${delay}ms`);
      element.dataset.revealState = "hidden";
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          observer.unobserve(element);
          element.dataset.revealState = "visible";
          element.addEventListener("transitionend", (event) => {
            if (
              event.target === element &&
              event.propertyName === "transform"
            ) {
              reset(element);
            }
          });
          timers.push(window.setTimeout(() => reset(element), CLEANUP_MS));
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    for (const element of originalInert.keys()) observer.observe(element);

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      elements.forEach(reset);
    };
  }, []);
}
