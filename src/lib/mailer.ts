import nodemailer from "nodemailer";

function requireEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Variável de ambiente ${name} não definida.`);
  return value;
}

/** Transporte SMTP do Nodemailer, configurado por variáveis de ambiente. */
export function createMailer() {
  const port = Number(process.env.SMTP_PORT ?? 587);

  return nodemailer.createTransport({
    host: requireEnv("SMTP_HOST"),
    port,
    // 465 usa TLS direto; as demais portas (587) usam STARTTLS.
    secure: port === 465,
    auth: {
      user: requireEnv("SMTP_USER"),
      pass: requireEnv("SMTP_PASS"),
    },
  });
}

/** Remetente padrão: MAIL_FROM, ou o próprio usuário do SMTP. */
export function defaultSender() {
  return process.env.MAIL_FROM ?? requireEnv("SMTP_USER");
}
