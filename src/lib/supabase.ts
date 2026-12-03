import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_KEY as string | undefined;

/** true quando o arquivo .env não foi preenchido (o app mostra um aviso em vez de tela branca). */
export const missingEnv = !url || !key;

export const supabase = createClient(url || "https://example.supabase.co", key || "missing-key");
