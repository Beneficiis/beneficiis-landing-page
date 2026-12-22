import { normalizeCnpj } from "@/utils/cnpj";
import { createSupabaseAdmin } from "@/lib/supabase";
import { hasAdditionalResponsible } from "@/utils/validate-pre-cadastro";

export type SavePreCadastroResult =
  { ok: true; leadId: string } | { ok: false; reason: "duplicate-cnpj" };

const digits = (value: string) => value.replace(/\D/g, "");

export async function savePreCadastro(
  data: FormData,
): Promise<SavePreCadastroResult> {
  const field = (name: string) => String(data.get(name) ?? "").trim();
  const supabase = createSupabaseAdmin();
  const cnpj = normalizeCnpj(field("cnpj"));

  const { data: existing, error: lookupError } = await supabase
    .from("leads")
    .select("id")
    .eq("cnpj", cnpj)
    .limit(1);
  if (lookupError) throw lookupError;
  if (existing.length > 0) return { ok: false, reason: "duplicate-cnpj" };

  const { data: lead, error: leadError } = await supabase
    .from("leads")
    .insert({
      company: field("empresa"),
      cnpj,
      receive_whatsapp: data.get("autoriza_whatsapp") === "sim",
      receive_email: data.get("autoriza_email") === "sim",
    })
    .select("id")
    .single();
  if (leadError) {
    if (leadError.code === "23505") {
      return { ok: false, reason: "duplicate-cnpj" };
    }
    throw leadError;
  }

  const responsibles = [
    {
      name: field("responsavel"),
      role: field("cargo"),
      email: field("email"),
      telephone: digits(field("telefone")),
      company: lead.id,
    },
  ];
  if (hasAdditionalResponsible(data)) {
    responsibles.push({
      name: field("nome_adicional"),
      role: field("cargo_adicional"),
      email: field("email_adicional"),
      telephone: digits(field("telefone_adicional")),
      company: lead.id,
    });
  }

  const { error: responsibleError } = await supabase
    .from("responsible")
    .insert(responsibles);
  if (responsibleError) {
    await supabase.from("leads").delete().eq("id", lead.id);
    throw responsibleError;
  }

  return { ok: true, leadId: lead.id };
}
