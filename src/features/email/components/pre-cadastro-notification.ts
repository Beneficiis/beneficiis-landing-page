import { formatCnpj, formatPhone } from "@/utils/masks";
import type {
  NotificationResponsible,
  PreCadastroNotification,
} from "../types/pre-cadastro-notification";

/** Cores do design system (tema escuro do site). */
const c = {
  page: "#141414", // --fundo-profundo
  card: "#242424", // --superficie
  inner: "#2c2c2c", // --superficie-hover
  border: "#363636", // --borda
  text: "#ffffff",
  soft: "#bfbfbf", // --texto-suave
  subtle: "#a6a6a6", // --texto-sutil
  accent: "#f5ec66", // --destaque
  onAccent: "#1f1f1f",
  ok: "#6cc287",
};

const font = "Arial, Helvetica, sans-serif";

/** Escapa o texto digitado pelo usuário antes de colocá-lo no HTML. */
export function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Rótulo pequeno em cima e valor embaixo; empilha bem em qualquer largura. */
function field(label: string, valueHtml: string, cls = "col field") {
  return `<td class="${cls}" width="50%" valign="top" style="padding:0 16px 20px 0;">
<div style="font-family:${font};font-size:12px;line-height:18px;letter-spacing:0.06em;text-transform:uppercase;color:${c.subtle};">${label}</div>
<div style="padding-top:4px;font-family:${font};font-size:16px;line-height:24px;color:${c.text};word-break:break-word;">${valueHtml}</div>
</td>`;
}

/** Duas colunas no desktop, uma embaixo da outra no celular. */
function pair(a: string, b: string) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>${a}${b}</tr></table>`;
}

/** Um campo por linha (para cartões em meia largura). */
function single(label: string, valueHtml: string) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>${field(label, valueHtml, "field").replace('width="50%"', 'width="100%"')}</tr></table>`;
}

/** Cartão (a própria célula tem o fundo, então cartões lado a lado têm a mesma altura). */
function card(title: string, bodyHtml: string, half = false) {
  return `<td class="col card" width="${half ? "49%" : "100%"}" valign="top" bgcolor="${c.inner}" style="background-color:${c.inner};border-radius:12px;padding:24px 24px 4px 24px;">
<div style="padding-bottom:12px;margin-bottom:16px;border-bottom:1px solid ${c.border};font-family:${font};font-size:18px;line-height:24px;font-weight:bold;color:${c.accent};">${title}</div>
${bodyHtml}
</td>`;
}

const gap = `<td class="gap" width="2%" style="width:2%;font-size:0;line-height:0;">&nbsp;</td>`;

/** Linha de cartões: lado a lado no desktop, empilhados no celular. */
function cards(...cells: string[]) {
  return `<tr><td class="px" style="padding:0 40px 16px 40px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>${cells.join(gap)}</tr></table>
</td></tr>`;
}

function mailto(email: string) {
  const safe = escapeHtml(email);
  return `<a href="mailto:${safe}" style="color:${c.accent};text-decoration:underline;">${safe}</a>`;
}

/** Cartão do responsável: 4 campos em coluna (meia largura) ou 2x2 (largura total). */
function responsibleCard(
  title: string,
  r: NotificationResponsible,
  half: boolean,
) {
  const name = escapeHtml(r.name);
  const role = escapeHtml(r.role);
  const phone = escapeHtml(formatPhone(r.telephone));
  const body = half
    ? single("Nome", name) +
      single("Cargo", role) +
      single("E-mail", mailto(r.email)) +
      single("Telefone", phone)
    : pair(field("Nome", name), field("Cargo", role)) +
      pair(field("E-mail", mailto(r.email)), field("Telefone", phone));
  return card(title, body, half);
}

function badge(allowed: boolean) {
  return allowed
    ? `<span style="display:inline-block;padding:2px 12px;border-radius:999px;background-color:${c.accent};color:${c.onAccent};font-weight:bold;font-size:13px;">Sim</span>`
    : `<span style="display:inline-block;padding:2px 12px;border-radius:999px;background-color:${c.border};color:${c.soft};font-weight:bold;font-size:13px;">Não</span>`;
}

/** HTML do aviso de novo pré-cadastro: 720px no desktop, 1 coluna no celular. */
export function preCadastroNotificationHtml(
  info: PreCadastroNotification,
  logoCid: string,
) {
  const company = escapeHtml(info.company);

  const responsibles = info.additional
    ? cards(
        responsibleCard("Responsável principal", info.principal, true),
        responsibleCard("Responsável adicional", info.additional, true),
      )
    : cards(responsibleCard("Responsável principal", info.principal, false));

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<title>Novo pré-cadastro: ${company}</title>
<style>
@media only screen and (max-width: 620px) {
  .outer { padding: 12px 8px !important; }
  .col { display: block !important; width: 100% !important; box-sizing: border-box !important; }
  .gap { display: block !important; width: 100% !important; height: 16px !important; }
  .field { padding-right: 0 !important; }
  .px { padding-left: 16px !important; padding-right: 16px !important; }
  .card { padding: 20px 20px 4px 20px !important; }
  .title { font-size: 24px !important; line-height: 30px !important; }
  .lead { padding-left: 20px !important; padding-right: 20px !important; }
}
</style>
</head>
<body style="margin:0;padding:0;background-color:${c.page};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${c.page}" style="background-color:${c.page};">
<tr><td class="outer" align="center" style="padding:40px 16px;">
<table role="presentation" width="720" cellpadding="0" cellspacing="0" border="0" bgcolor="${c.card}" style="width:100%;max-width:720px;background-color:${c.card};border-radius:16px;">

<tr><td align="center" style="padding:40px 32px 8px 32px;">
<img src="cid:${logoCid}" width="55" height="84" alt="" style="display:block;border:0;outline:none;">
</td></tr>
<tr><td align="center" style="padding:12px 32px 0 32px;font-family:${font};font-size:22px;line-height:28px;font-weight:bold;letter-spacing:0.14em;color:${c.accent};">BENEFICIIS</td></tr>
<tr><td align="center" style="padding:28px 32px 0 32px;"><div style="height:3px;width:44px;line-height:3px;font-size:0;background-color:${c.accent};border-radius:2px;">&nbsp;</div></td></tr>
<tr><td align="center" style="padding:20px 32px 0 32px;font-family:${font};font-size:13px;line-height:18px;letter-spacing:0.08em;text-transform:uppercase;color:${c.soft};">Novo pré-cadastro realizado</td></tr>
<tr><td class="title" align="center" style="padding:8px 32px 0 32px;font-family:${font};font-size:32px;line-height:38px;font-weight:bold;color:${c.text};">${company}</td></tr>
<tr><td class="lead" align="center" style="padding:12px 64px 36px 64px;font-family:${font};font-size:16px;line-height:26px;color:${c.soft};">O cadastro abaixo foi concluído na plataforma. Confira os dados da empresa e dos responsáveis.</td></tr>

${cards(
  card(
    "Empresa",
    pair(
      field("Nome", company),
      field("CNPJ", escapeHtml(formatCnpj(info.cnpj))),
    ),
  ),
)}
${responsibles}
${cards(
  card(
    "Autorizações de conteúdos (responsável principal)",
    pair(
      field("Por e-mail", badge(info.receiveEmail)),
      field("Pelo WhatsApp", badge(info.receiveWhatsapp)),
    ),
  ),
)}

<tr><td align="center" style="padding:16px 32px 40px 32px;font-family:${font};font-size:12px;line-height:18px;color:${c.subtle};">Aviso automático da BENEFICIIS. Não responda a este e-mail.</td></tr>

</table>
</td></tr>
</table>
</body>
</html>`;
}
