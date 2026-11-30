import {createClient, type SupabaseClient} from '@supabase/supabase-js';

const env = (import.meta as {env?: Record<string, string | undefined>}).env;
const supabaseUrl = env?.VITE_SUPABASE_URL?.trim() ?? '';
const supabaseAnonKey = env?.VITE_SUPABASE_ANON_KEY?.trim() ?? '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

let waitlistClient: SupabaseClient | null = null;

/**
 * Creates a dedicated, non-persisting Supabase client for public waitlist writes.
 * Using `persistSession: false` ensures waitlist signups never interfere with
 * existing INSTACHAT user authentication sessions.
 */
export function getWaitlistSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) {
    return null;
  }

  if (!waitlistClient) {
    waitlistClient = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
  }

  return waitlistClient;
}
