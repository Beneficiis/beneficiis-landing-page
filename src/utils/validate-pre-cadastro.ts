import { isValidCnpj, normalizeCnpj } from "@/utils/cnpj";
import {
  additionalFields,
  requiredFields,
  type AdditionalField,
  type FormErrors,
  type RequiredField,
} from "@/features/pre-cadastro/types/pre-cadastro";

const requiredMessages: Record<RequiredField, string> = {
  empresa: "Informe o nome da empresa.",
  cnpj: "Informe o CNPJ.",
  responsavel: "Informe o nome do responsável.",
  cargo: "Informe o cargo na empresa.",
  email: "Informe o e-mail.",
  telefone: "Informe o telefone.",
};

const additionalMessages: Record<AdditionalField, string> = {
  nome_adicional: "Informe o nome do responsável adicional.",
  cargo_adicional: "Informe o cargo do responsável adicional.",
  email_adicional: "Informe o e-mail do responsável adicional.",
  telefone_adicional: "Informe o telefone do responsável adicional.",
};

export function hasAdditionalResponsible(data: FormData) {
  return data.get("adicional_ativo") === "sim";
}

const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function digits(value: string) {
  return value.replace(/\D/g, "");
}

export function validatePreCadastro(data: FormData): FormErrors {
  const get = (name: string) => String(data.get(name) ?? "").trim();
  const errors: FormErrors = {};

  for (const field of requiredFields) {
    if (!get(field)) errors[field] = requiredMessages[field];
  }

  if (get("email") && !emailPattern.test(get("email"))) {
    errors.email = "Informe um e-mail válido, como nome@empresa.com.br.";
  }

  if (hasAdditionalResponsible(data)) {
    for (const field of additionalFields) {
      if (!get(field)) errors[field] = additionalMessages[field];
    }
    if (get("email_adicional") && !emailPattern.test(get("email_adicional"))) {
      errors.email_adicional =
        "Informe um e-mail válido para o responsável adicional.";
    }
    const extraPhone = digits(get("telefone_adicional"));
    if (
      get("telefone_adicional") &&
      (extraPhone.length < 10 || extraPhone.length > 11)
    ) {
      errors.telefone_adicional =
        "Informe o telefone com DDD, com 10 ou 11 números.";
    }
  }

  if (get("cnpj")) {
    if (normalizeCnpj(get("cnpj")).length !== 14) {
      errors.cnpj = "O CNPJ precisa ter 14 caracteres.";
    } else if (!isValidCnpj(get("cnpj"))) {
      errors.cnpj = "O CNPJ informado não é válido.";
    }
  }

  const phone = digits(get("telefone"));
  if (get("telefone") && (phone.length < 10 || phone.length > 11)) {
    errors.telefone = "Informe o telefone com DDD, com 10 ou 11 números.";
  }

  if (data.get("aceite_politica") !== "sim") {
    errors.politica =
      "Para fazer o pré-cadastro, aceite a Política de Privacidade.";
  }

  return errors;
}
