import { createMailer, defaultSender } from "@/lib/mailer";
import { emailLogoBase64 } from "@/lib/email-logo";
import { preCadastroNotificationHtml } from "../components/pre-cadastro-notification";
import { formatCnpj, formatPhone } from "@/utils/masks";
import type {
  NotificationResponsible,
  PreCadastroNotification,
} from "../types/pre-cadastro-notification";

function requireEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Variável de ambiente ${name} não definida.`);
  return value;
}

const logoCid = "beneficiis-logo";

const yesNo = (value: boolean) => (value ? "Sim" : "Não");

function responsibleText(label: string, r: NotificationResponsible) {
  return [
    `${label}:`,
    `  Nome: ${r.name}`,
    `  Cargo: ${r.role}`,
    `  E-mail: ${r.email}`,
    `  Telefone: ${formatPhone(r.telephone)}`,
  ].join("\n");
}

/**
 * Avisa o e-mail fixo (MAIL_TO) de que um pré-cadastro foi feito, com os dados
 * da empresa e dos responsáveis.
 */
export async function sendPreCadastroNotification(
  info: PreCadastroNotification,
) {
  const to = requireEnv("MAIL_TO");
  const cnpj = formatCnpj(info.cnpj);

  const text = [
    "Um novo pré-cadastro foi realizado na plataforma BENEFICIIS.",
    "",
    "Empresa:",
    `  Nome: ${info.company}`,
    `  CNPJ: ${cnpj}`,
    "",
    responsibleText("Responsável principal", info.principal),
    ...(info.additional
      ? ["", responsibleText("Responsável adicional", info.additional)]
      : []),
    "",
    "Autorizações do responsável principal:",
    `  Receber conteúdos por e-mail: ${yesNo(info.receiveEmail)}`,
    `  Receber conteúdos pelo WhatsApp: ${yesNo(info.receiveWhatsapp)}`,
  ].join("\n");

  const html = preCadastroNotificationHtml(info, logoCid);

  return createMailer().sendMail({
    from: defaultSender(),
    to,
    subject: `Novo pré-cadastro: ${info.company.replace(/[\r\n]+/g, " ")}`,
    text,
    html,
    attachments: [
      {
        filename: "beneficiis.png",
        content: Buffer.from(emailLogoBase64, "base64"),
        contentType: "image/png",
        cid: logoCid,
      },
    ],
  });
}
