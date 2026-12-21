import { normalizeCnpj } from "./cnpj";

function onlyDigits(value: string) {
  return value.replace(/\D/g, "");
}

export function formatCnpj(value: string) {
  const c = normalizeCnpj(value).slice(0, 14);
  const [a, b, d, e, f] = [
    c.slice(0, 2),
    c.slice(2, 5),
    c.slice(5, 8),
    c.slice(8, 12),
    c.slice(12),
  ];
  return a + (b && `.${b}`) + (d && `.${d}`) + (e && `/${e}`) + (f && `-${f}`);
}

export function formatPhone(value: string) {
  const d = onlyDigits(value).slice(0, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return d.replace(/^(\d{2})(\d+)/, "($1) $2");
  if (d.length <= 10) return d.replace(/^(\d{2})(\d{4})(\d+)/, "($1) $2-$3");
  return d.replace(/^(\d{2})(\d{5})(\d+)/, "($1) $2-$3");
}
