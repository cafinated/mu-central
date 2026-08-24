import { redirect } from "next/navigation";
import { Bell, Search, ShoppingBag } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { logoutAction } from "@/lib/actions/auth";
import { ModuleCard } from "@/components/module-card";

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .maybeSingle();

  const firstName = profile?.full_name?.split(" ")[0] ?? "there";

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-display text-lg font-bold tracking-tight">
          MU{" "}
          <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
            Central
          </span>
        </span>
        <form action={logoutAction}>
          <button
            type="submit"
            className="text-sm font-medium text-neutral-500 transition hover:text-neutral-900 dark:hover:text-white"
          >
            Log out
          </button>
        </form>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-16 pt-4 sm:pt-10">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          Welcome back, {firstName} 👋
        </h1>
        <p className="mt-2 max-w-xl text-neutral-500 dark:text-neutral-400">
          Everything happening on campus — notices, lost items, and stuff for
          sale — all in one place.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:grid-rows-2 md:auto-rows-fr">
          <ModuleCard
            href="/notices"
            title="Notice Board"
            description="Academic updates, events, and urgent announcements from your campus community."
            icon={Bell}
            className="md:row-span-2"
          />
          <ModuleCard
            href="/lost-found"
            title="Lost & Found"
            description="Lost something? Found something? Reconnect it with its owner."
            icon={Search}
          />
          <ModuleCard
            href="/marketplace"
            title="Buy & Sell"
            description="Books, electronics, furniture — buy and sell within campus."
            icon={ShoppingBag}
          />
        </div>
      </main>
    </div>
  );
}
