import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { AUTH_DISABLED } from "@/lib/auth-flags";

/**
 * Cookie-bound Supabase client for the admin area (authenticated owner).
 * Reads the session from cookies so RLS write policies apply.
 *
 * Bypass temporal: si AUTH_DISABLED está activo y existe
 * SUPABASE_SERVICE_ROLE_KEY, el panel usa esa clave para leer/escribir
 * sin depender de una sesión de Supabase Auth.
 */
export async function createSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (AUTH_DISABLED && serviceRole) {
    return createClient(url, serviceRole, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }

  const cookieStore = await cookies();
  return createServerClient(url, anon, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Called from a Server Component — the proxy refreshes the session.
        }
      },
    },
  });
}
