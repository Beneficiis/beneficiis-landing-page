"use client";

import { useEffect } from "react";

const STAGGER_MS = 60;
const MAX_DELAY_MS = 240;
const CLEANUP_MS = 1800;

function reset(element: HTMLElement) {
  delete element.dataset.revealState;
  element.style.removeProperty("--reveal-delay");
}

export function useScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    const timers: number[] = [];

    for (const element of elements) {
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
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    for (const element of elements) observer.observe(element);

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      elements.forEach(reset);
    };
  }, []);
}
