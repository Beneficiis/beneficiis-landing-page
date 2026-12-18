export const additionalFields = [
  "nome_adicional",
  "cargo_adicional",
  "email_adicional",
  "telefone_adicional",
] as const;

export type AdditionalField = (typeof additionalFields)[number];

export const requiredFields = [
  "empresa",
  "cnpj",
  "responsavel",
  "cargo",
  "email",
  "telefone",
] as const;

export type RequiredField = (typeof requiredFields)[number];

export type FormErrors = Partial<
  Record<RequiredField | AdditionalField | "politica", string>
>;
