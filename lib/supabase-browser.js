"use client";
import { createBrowserClient } from "@supabase/ssr";

/**
 * Browser-side Supabase client.
 * Use ONLY in "use client" components.
 */
export function createSupabaseBrowserClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  );
}
