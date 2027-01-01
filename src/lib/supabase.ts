import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseKey &&
    !supabaseUrl.includes('YOUR_PROJECT_REF') &&
    !supabaseKey.includes('YOUR_SUPABASE')
);

/**
 * Private admin console path.
 * Never linked anywhere on the public site. True access control is enforced
 * inside Postgres RLS (private.is_admin()) and Storage policies — non-admins
 * get a neutral 404 page and zero data even if they know this URL.
 */
const rawAdminPath = (import.meta.env.VITE_ADMIN_PATH as string | undefined)?.trim();
export const ADMIN_PATH =
  rawAdminPath && rawAdminPath.startsWith('/')
    ? rawAdminPath.replace(/\/+$/, '')
    : '/studio-vault-9k4m';

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
