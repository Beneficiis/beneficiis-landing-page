"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useTraduzir } from "@/features/idioma/components/traduzir";
import { useIdioma } from "@/features/idioma/hooks/use-idioma";

export type CarouselSlide = {
  image?: string | StaticImageData;
  imagePosition?: string;
  children: ReactNode;
};

type HeroCarouselProps = {
  label: string;
  slides: CarouselSlide[];
  interval?: number;
};

const veil =
  "linear-gradient(180deg, rgb(24 24 24 / 0.35) 0%, transparent 30%, transparent 70%, rgb(24 24 24 / 0.45) 100%), linear-gradient(90deg, rgb(24 24 24 / 0.95) 0%, rgb(24 24 24 / 0.9) 45%, rgb(24 24 24 / 0.7) 58%, rgb(24 24 24 / 0.3) 75%, transparent 100%)";

const arrow =
  "flex size-11 cursor-pointer items-center justify-center rounded-full text-branco transition-colors duration-150 hover:text-destaque max-md:border max-md:border-branco/30 max-md:hover:border-destaque";

export function HeroCarousel({
  label,
  slides,
  interval = 9000,
}: HeroCarouselProps) {
  const t = useTraduzir();
  const idioma = useIdioma();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(true);
  const count = slides.length;

  const [cycle, setCycle] = useState(0);

  const go = useCallback(
    (index: number) => {
      setActive((index + count) % count);
      setCycle((value) => value + 1);
    },
    [count],
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const running = !paused && !reduceMotion;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setActive((active + 1) % count), interval);
    return () => clearTimeout(timer);
  }, [running, active, cycle, interval, count]);

  return (
    <section
      aria-roledescription="carrossel"
      aria-label={t(label)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative isolate grid overflow-hidden bg-fundo"
    >
      {slides.map((slide, i) => (
        <div
          key={i}
          role="group"
          aria-roledescription="slide"
          aria-label={
            idioma === "en"
              ? `Slide ${i + 1} of ${count}`
              : `Slide ${i + 1} de ${count}`
          }
          aria-hidden={active !== i}
          inert={active !== i}
          className={`relative z-1 flex flex-col [grid-area:1/1] md:items-center md:pb-22 ${
            active === i
              ? "z-2 opacity-100 transition-opacity duration-700"
              : "invisible opacity-0 transition-[opacity,visibility] [transition-delay:0s,700ms] duration-700"
          } md:flex-row`}
        >
          <div className="relative aspect-video w-full overflow-hidden max-xs:aspect-3/2 md:absolute md:inset-0 md:aspect-auto">
            {slide.image ? (
              <Image
                src={slide.image}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: slide.imagePosition ?? "50% 42%" }}
              />
            ) : (
              <div className="absolute inset-0 bg-superficie" />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-1 max-md:hidden"
              style={{ background: veil }}
            />
          </div>

          <div className="relative z-3 wrap flex flex-1 flex-col pt-espaco-6 pb-espaco-8 md:w-full md:flex-none md:py-espaco-16">
            <div className="flex flex-1 flex-col gap-espaco-4 md:min-h-100 md:max-w-[calc(56vw_-_32px)] md:gap-espaco-6 lg:min-h-[450px] lg:max-w-[min(680px,calc(50vw_-_64px),600px)] [&>:last-child]:mt-auto">
              {slide.children}
            </div>
          </div>
        </div>
      ))}

      <div className="pointer-events-none z-5 pb-10 [grid-area:2/1] md:self-end md:pb-espaco-8 md:[grid-area:1/1]">
        <div className="wrap flex items-center gap-espaco-2">
          <button
            type="button"
            aria-label={t("Slide anterior")}
            onClick={() => go(active - 1)}
            className={`${arrow} pointer-events-auto max-md:order-2`}
          >
            <ArrowIcon direction="left" />
          </button>
          <div
            role="group"
            aria-label={t("Escolher slide")}
            className="flex items-center gap-0.5 max-md:order-1 max-md:mr-auto"
          >
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={
                  idioma === "en"
                    ? `Go to slide ${i + 1}`
                    : `Ir para o slide ${i + 1}`
                }
                aria-current={active === i}
                onClick={() => go(i)}
                className="pointer-events-auto flex h-11 min-w-7 cursor-pointer items-center justify-center"
              >
                <span
                  aria-hidden="true"
                  className={`relative block h-1 w-3.5 overflow-hidden rounded-full transition-[width,background-color] duration-200 ease-abrir ${
                    active === i
                      ? "bg-titulo-destaque max-md:w-7"
                      : "bg-branco/45"
                  }`}
                >
                  {running && i === (active + 1) % count && (
                    <span
                      key={`${active}-${cycle}`}
                      className="absolute inset-0 origin-left bg-destaque"
                      style={{
                        animation: `progress-fill ${interval}ms linear forwards`,
                      }}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label={t("Próximo slide")}
            onClick={() => go(active + 1)}
            className={`${arrow} pointer-events-auto max-md:order-3`}
          >
            <ArrowIcon direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
}

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={direction === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}
