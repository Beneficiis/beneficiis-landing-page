import type { ComponentProps } from "react";

type SectionProps = ComponentProps<"section"> & {
  /** "profundo" usa o fundo mais escuro; "superficie" o card-like. */
  tone?: "padrao" | "profundo" | "superficie";
};

const tones = {
  padrao: "bg-fundo",
  profundo: "bg-fundo-profundo",
  superficie: "bg-superficie",
};

export function Section({
  tone = "padrao",
  className = "",
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={`${tones[tone]} py-espaco-16 md:py-espaco-24 ${className}`}
      {...props}
    >
      <div className="wrap">{children}</div>
    </section>
  );
}
