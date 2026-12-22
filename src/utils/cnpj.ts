const weights = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

/** Letras maiúsculas e números, sem pontuação (CNPJ numérico ou alfanumérico). */
export function normalizeCnpj(value: string) {
  return value.replace(/[^0-9a-zA-Z]/g, "").toUpperCase();
}

function checkDigit(chars: string) {
  const sum = [...chars].reduce(
    (total, char, i) =>
      total +
      (char.charCodeAt(0) - 48) * weights[weights.length - chars.length + i],
    0,
  );
  const rest = sum % 11;
  return rest < 2 ? 0 : 11 - rest;
}

/**
 * Confere o formato (12 caracteres 0-9/A-Z e 2 dígitos) e os dígitos
 * verificadores (módulo 11, valor de cada caractere = código ASCII - 48).
 */
export function isValidCnpj(value: string) {
  const cnpj = normalizeCnpj(value);
  if (!/^[0-9A-Z]{12}\d{2}$/.test(cnpj)) return false;
  if (/^(.)\1{13}$/.test(cnpj)) return false;

  const base = cnpj.slice(0, 12);
  const first = checkDigit(base);
  const second = checkDigit(base + first);
  return cnpj.slice(12) === `${first}${second}`;
}
