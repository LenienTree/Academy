import 'server-only';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database';

export function isAdminClientConfigured(): boolean {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  // The public anon key pasted here by mistake is refused by every locked table,
  // so treat it the same as a missing key.
  return Boolean(key) && key !== process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
}

/** Bypasses row level security. Only for server code that has done its own checks. */
export function createAdminClient() {
  if (!isAdminClientConfigured()) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is missing, or is set to the public anon key.');
  }
  return createSupabaseClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }
  );
}
