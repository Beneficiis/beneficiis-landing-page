import { sendPreCadastroNotification } from "@/features/email/api/send-pre-cadastro-notification";
import { savePreCadastro } from "@/features/pre-cadastro/api/save-pre-cadastro";
import {
  hasAdditionalResponsible,
  validatePreCadastro,
} from "@/utils/validate-pre-cadastro";

/**
 * POST /api/pre-cadastro
 * Recebe o formulário (multipart/form-data), valida, grava no Supabase e envia
 * um aviso por e-mail ao endereço fixo MAIL_TO, com os dados da empresa e dos responsáveis.
 */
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

  // O cadastro já está salvo: falha no e-mail é registrada, mas não derruba o envio.
  try {
    await sendPreCadastroNotification({
      company: field("empresa"),
      cnpj: digits(field("cnpj")),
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
    });
  } catch (error) {
    console.error("Falha ao enviar o aviso do pré-cadastro:", error);
  }

  return Response.json({ ok: true });
}
