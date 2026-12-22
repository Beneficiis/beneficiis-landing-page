import nodemailer from "nodemailer";
import { defaultRetryOptions, type RetryOptions } from "@/utils/retry";

function requireEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Variável de ambiente ${name} não definida.`);
  return value;
}

export function createMailer() {
  const port = Number(process.env.SMTP_PORT ?? 587);

  return nodemailer.createTransport({
    host: requireEnv("SMTP_HOST"),
    port,
    secure: port === 465,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
    auth: {
      user: requireEnv("SMTP_USER"),
      pass: requireEnv("SMTP_PASS"),
    },
  });
}

function integerEnv(name: string, fallback: number, min: number) {
  const value = Number(process.env[name]);
  return process.env[name] && Number.isInteger(value) && value >= min
    ? value
    : fallback;
}

export function mailRetryOptions(): RetryOptions {
  return {
    attempts: integerEnv(
      "MAIL_RETRY_ATTEMPTS",
      defaultRetryOptions.attempts,
      1,
    ),
    delayMs: integerEnv("MAIL_RETRY_DELAY_MS", defaultRetryOptions.delayMs, 0),
  };
}

export function defaultSender() {
  return process.env.MAIL_FROM ?? requireEnv("SMTP_USER");
}
