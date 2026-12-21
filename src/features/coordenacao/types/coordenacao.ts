import type { ReactNode } from "react";

/** Cartão numerado: título, subtítulo opcional e um parágrafo por item. */
export type CardNumerado = {
  title: string;
  subtitle?: string;
  description: string[];
};

/** Cartão com ícone, título e texto. */
export type CardIcone = {
  icon: ReactNode;
  title: string;
  text: string;
};

export type NextLink = {
  href: string;
  label: string;
};
