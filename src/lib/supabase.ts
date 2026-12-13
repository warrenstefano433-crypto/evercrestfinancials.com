import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function supabaseServer() {
  const jar = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return jar.getAll();
        },
        setAll(items: any) {
          try {
            items.forEach(({ name, value, options }: any) => {
              jar.set(name, value, options);
            });
          } catch (error) {
            console.error("Failed to set cookies:", error);
          }
        },
      },
    }
  );
}

export async function requireAdmin() {
  const supabase = await supabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { supabase, authorized: false as const };
  const { data: assurance, error: assuranceError } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (assuranceError || assurance?.currentLevel !== 'aal2') return { supabase, authorized: false as const };
  const { data, error } = await supabase.from('admin_members').select('user_id').eq('user_id', user.id).maybeSingle();
  return { supabase, authorized: !error && !!data };
}
