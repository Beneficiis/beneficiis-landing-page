import type { ComponentProps } from "react";

export function Eyebrow({ className = "", ...props }: ComponentProps<"p">) {
  return (
    <p
      className={`m-0 rotulo tracking-[0.08em] text-destaque-texto uppercase max-sm:text-xs max-sm:leading-4 ${className}`.trim()}
      {...props}
    />
  );
}
