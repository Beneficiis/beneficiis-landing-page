import type { ComponentProps } from "react";

type SectionProps = ComponentProps<"section"> & {
  /** "profundo" usa o fundo mais escuro; "superficie" o card-like. */
  tone?: "padrao" | "profundo" | "superficie";
  /** "compacto" mantém 64px de espaço vertical também em telas largas. */
  spacing?: "padrao" | "compacto";
};

const tones = {
  padrao: "bg-fundo",
  profundo: "bg-fundo-profundo",
  superficie: "bg-superficie",
};

const spacings = {
  padrao: "py-espaco-16 md:py-espaco-24",
  compacto: "py-espaco-16",
};

export function Section({
  tone = "padrao",
  spacing = "padrao",
  className = "",
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={`${tones[tone]} ${spacings[spacing]} ${className}`}
      {...props}
    >
      <div className="wrap">{children}</div>
    </section>
  );
}
