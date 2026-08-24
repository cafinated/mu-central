import Image from "next/image";
import Link from "next/link";
import { Bell, PackageSearch, ShoppingBag } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { logoutAction } from "@/lib/actions/auth";
import { ThemeToggle } from "@/components/theme-toggle";

export async function SiteHeader() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let avatarUrl: string | null = null;
  let fullName: string | null = null;

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name, avatar_url")
      .eq("id", user.id)
      .maybeSingle();
    avatarUrl = profile?.avatar_url ?? null;
    fullName = profile?.full_name ?? null;
  }

  return (
    <header className="sticky top-0 z-10 border-b border-card-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight"
        >
          MU{" "}
          <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
            Central
          </span>
        </Link>

        <nav className="flex items-center gap-1 text-sm font-medium text-neutral-600 dark:text-neutral-300">
          <Link
            href="/notices"
            className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 transition hover:bg-neutral-100 hover:text-violet-600 dark:hover:bg-neutral-800"
          >
            <Bell className="h-4 w-4" />
            <span className="hidden sm:inline">Notices</span>
          </Link>
          <Link
            href="/lost-found"
            className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 transition hover:bg-neutral-100 hover:text-violet-600 dark:hover:bg-neutral-800"
          >
            <PackageSearch className="h-4 w-4" />
            <span className="hidden sm:inline">Lost & Found</span>
          </Link>
          <Link
            href="/marketplace"
            className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 transition hover:bg-neutral-100 hover:text-violet-600 dark:hover:bg-neutral-800"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Marketplace</span>
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/profile" title="Your profile">
            {avatarUrl ? (
              <Image
                src={avatarUrl}
                alt={fullName ?? "Profile"}
                width={32}
                height={32}
                className="h-8 w-8 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-pink-500 text-xs font-semibold text-white">
                {fullName?.[0]?.toUpperCase() ?? "?"}
              </div>
            )}
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="text-sm font-medium text-neutral-500 transition hover:text-neutral-900 dark:hover:text-white"
            >
              Log out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
