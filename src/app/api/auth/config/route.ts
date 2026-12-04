import { NextResponse } from "next/server";
import { getSupabaseConfig } from "@/lib/auth/supabase-config";

export const dynamic = "force-dynamic";

export async function GET() {
  const { supabaseUrl, supabaseAnonKey, isConfigured } = getSupabaseConfig();
  const headers = {
    "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  };

  if (!isConfigured) {
    return NextResponse.json(
      {
        success: false,
        error:
          "Supabase authentication is not configured. Please set valid NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY environment variables and redeploy.",
      },
      { status: 503, headers }
    );
  }

  return NextResponse.json(
    {
      success: true,
      supabaseUrl,
      supabaseAnonKey,
    },
    { headers }
  );
}
