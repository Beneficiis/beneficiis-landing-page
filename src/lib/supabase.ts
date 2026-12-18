import { createClient } from "@supabase/supabase-js";

function requireEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Variável de ambiente ${name} não definida.`);
  return value;
}

/**
 * Cliente do Supabase para uso só no servidor (rotas e server actions).
 * Usa a chave service_role, que ignora o RLS: nunca importe este arquivo em
 * componentes de cliente nem exponha a chave com NEXT_PUBLIC_.
 */
export function createSupabaseAdmin() {
  return createClient(
    requireEnv("SUPABASE_URL"),
    requireEnv("SUPABASE_SERVICE_ROLE_KEY"),
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
