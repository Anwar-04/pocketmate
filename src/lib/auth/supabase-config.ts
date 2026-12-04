/**
 * Safely normalizes and validates Supabase environment variables.
 * Handles edge cases like quotes pasted from .env files, accidental whitespace,
 * missing protocols, or template placeholders.
 */
export function getSupabaseConfig() {
  let rawUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim();
  rawUrl = rawUrl.replace(/^["']+|["']+$/g, "").trim();

  // Handle accidental KEY=VALUE paste into hosting env UI
  if (rawUrl.includes("=")) {
    rawUrl = rawUrl.split("=").slice(1).join("=").trim().replace(/^["']+|["']+$/g, "").trim();
  }

  if (rawUrl && !rawUrl.startsWith("http://") && !rawUrl.startsWith("https://")) {
    rawUrl = "https://" + rawUrl;
  }

  rawUrl = rawUrl.replace(/\/+$/, "");

  let supabaseUrl = "";
  if (rawUrl && !rawUrl.includes("[") && !rawUrl.includes("]")) {
    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        supabaseUrl = rawUrl;
      }
    } catch {
      supabaseUrl = "";
    }
  }

  let rawKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "").trim();
  rawKey = rawKey.replace(/^["']+|["']+$/g, "").trim();
  if (rawKey.includes("=")) {
    rawKey = rawKey.split("=").slice(1).join("=").trim().replace(/^["']+|["']+$/g, "").trim();
  }

  let supabaseAnonKey = "";
  if (rawKey && rawKey.length > 20 && !rawKey.includes("...") && !rawKey.includes("[")) {
    supabaseAnonKey = rawKey;
  }

  return {
    supabaseUrl,
    supabaseAnonKey,
    isConfigured: Boolean(supabaseUrl && supabaseAnonKey),
  };
}
