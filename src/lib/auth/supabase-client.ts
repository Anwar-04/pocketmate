import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseConfig } from "./supabase-config";

/**
 * Creates a browser-side Supabase client for authentication and public operations.
 */
export function createClient() {
  const { supabaseUrl, supabaseAnonKey, isConfigured } = getSupabaseConfig();
  if (!isConfigured) {
    throw new Error(
      "Supabase authentication is not configured. Please set valid NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY environment variables."
    );
  }
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}

/**
 * Creates a browser-side Supabase client from runtime-fetched public config.
 */
export function createClientFromConfig(supabaseUrl: string, supabaseAnonKey: string) {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Supabase authentication is not configured. Please set valid NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY environment variables."
    );
  }
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}
