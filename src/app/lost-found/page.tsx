import Link from "next/link";
import { PackageSearch, Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { EmptyState } from "@/components/empty-state";
import { LostFoundCard } from "@/components/lost-found-card";
import type { LostFoundItem, LostFoundType } from "@/lib/types";

export default async function LostFoundPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type: rawType } = await searchParams;
  const type: LostFoundType = rawType === "found" ? "found" : "lost";

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: items } = await supabase
    .from("lost_found")
    .select(
      "id, user_id, type, title, description, location, image_url, status, created_at, profiles(full_name, email)",
    )
    .eq("type", type)
    .order("status", { ascending: true })
    .order("created_at", { ascending: false });

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Link
          href="/"
          className="text-sm font-medium text-neutral-500 transition hover:text-neutral-900 dark:hover:text-white"
        >
          ← Home
        </Link>
        <Link
          href={`/lost-found/new?type=${type}`}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-violet-500/20 transition hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          Post Item
        </Link>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-16">
        <h1 className="font-display text-3xl font-bold">Lost & Found</h1>
        <p className="mt-1 text-neutral-500 dark:text-neutral-400">
          Lost something? Found something? Reconnect it with its owner.
        </p>

        <div className="mt-6 inline-flex rounded-full border border-card-border bg-card p-1">
          <Link
            href="/lost-found?type=lost"
            className={`rounded-full px-5 py-1.5 text-sm font-medium transition ${
              type === "lost"
                ? "bg-gradient-to-r from-violet-600 to-pink-500 text-white"
                : "text-neutral-600 dark:text-neutral-300"
            }`}
          >
            Lost
          </Link>
          <Link
            href="/lost-found?type=found"
            className={`rounded-full px-5 py-1.5 text-sm font-medium transition ${
              type === "found"
                ? "bg-gradient-to-r from-violet-600 to-pink-500 text-white"
                : "text-neutral-600 dark:text-neutral-300"
            }`}
          >
            Found
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {!items || items.length === 0 ? (
            <div className="sm:col-span-2 lg:col-span-3">
              <EmptyState
                icon={PackageSearch}
                title={`No ${type} items yet`}
                description={
                  type === "lost"
                    ? "Lost something on campus? Post it here so others can help."
                    : "Found something? Post it here so the owner can find it."
                }
              />
            </div>
          ) : (
            items.map((item) => (
              <LostFoundCard
                key={item.id}
                item={item as unknown as LostFoundItem}
                isOwner={user?.id === item.user_id}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
}
