import { sendPreCadastroNotification } from "@/features/email/api/send-pre-cadastro-notification";
import { savePreCadastro } from "@/features/pre-cadastro/api/save-pre-cadastro";
import { mailRetryOptions } from "@/lib/mailer";
import { normalizeCnpj } from "@/utils/cnpj";
import { retry } from "@/utils/retry";
import {
  hasAdditionalResponsible,
  validatePreCadastro,
} from "@/utils/validate-pre-cadastro";

export async function POST(request: Request) {
  const data = await request.formData();

  const errors = validatePreCadastro(data);
  if (Object.keys(errors).length > 0) {
    return Response.json({ errors }, { status: 400 });
  }

  try {
    const saved = await savePreCadastro(data);
    if (!saved.ok) {
      return Response.json(
        { errors: { cnpj: "Este CNPJ já possui pré-cadastro." } },
        { status: 409 },
      );
    }
  } catch (error) {
    console.error("Falha ao gravar o pré-cadastro:", error);
    return Response.json(
      { error: "Não foi possível gravar o pré-cadastro." },
      { status: 500 },
    );
  }

  const field = (name: string) => String(data.get(name) ?? "").trim();
  const digits = (value: string) => value.replace(/\D/g, "");

  const retryOptions = mailRetryOptions();

  try {
    await retry(
      () =>
        sendPreCadastroNotification({
          company: field("empresa"),
          cnpj: normalizeCnpj(field("cnpj")),
          principal: {
            name: field("responsavel"),
            role: field("cargo"),
            email: field("email"),
            telephone: digits(field("telefone")),
          },
          additional: hasAdditionalResponsible(data)
            ? {
                name: field("nome_adicional"),
                role: field("cargo_adicional"),
                email: field("email_adicional"),
                telephone: digits(field("telefone_adicional")),
              }
            : undefined,
          receiveEmail: data.get("autoriza_email") === "sim",
          receiveWhatsapp: data.get("autoriza_whatsapp") === "sim",
        }),
      retryOptions,
    );
  } catch (error) {
    console.error(
      `Falha ao enviar o aviso do pré-cadastro após ${retryOptions.attempts} tentativa(s):`,
      error,
    );
  }

  return Response.json({ ok: true });
}
