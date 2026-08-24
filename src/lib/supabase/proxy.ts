import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";

const PUBLIC_PATHS = ["/login", "/signup"];
const AUTH_PATH_PREFIX = "/auth";

async function isProfileComplete(
  supabase: SupabaseClient,
  userId: string,
): Promise<boolean> {
  try {
    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name, branch, year")
      .eq("id", userId)
      .maybeSingle();

    return Boolean(profile?.full_name && profile?.branch && profile?.year);
  } catch {
    // `profiles` table doesn't exist yet (before the step 3 SQL is run).
    // Fail open so the app isn't locked out during setup.
    return true;
  }
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  const isPublicPath = PUBLIC_PATHS.includes(pathname);
  const isAuthPath = pathname.startsWith(AUTH_PATH_PREFIX);
  const isCompleteProfilePath = pathname === "/complete-profile";

  if (!user && !isPublicPath && !isAuthPath) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("redirectTo", pathname);
    return NextResponse.redirect(url);
  }

  if (user && isPublicPath) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    url.search = "";
    return NextResponse.redirect(url);
  }

  if (user && !isAuthPath && !isCompleteProfilePath) {
    if (!(await isProfileComplete(supabase, user.id))) {
      const url = request.nextUrl.clone();
      url.pathname = "/complete-profile";
      return NextResponse.redirect(url);
    }
  }

  if (user && isCompleteProfilePath) {
    if (await isProfileComplete(supabase, user.id)) {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url);
    }
  }

  return supabaseResponse;
}
