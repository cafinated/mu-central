import Link from "next/link";
import { PackageSearch, Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { sanitizeSearchTerm } from "@/lib/constants";
import { EmptyState } from "@/components/empty-state";
import { LostFoundCard } from "@/components/lost-found-card";
import { SearchBar } from "@/components/search-bar";
import type { LostFoundItem, LostFoundType } from "@/lib/types";

export default async function LostFoundPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; q?: string }>;
}) {
  const { type: rawType, q } = await searchParams;
  const type: LostFoundType = rawType === "found" ? "found" : "lost";
  const search = q ? sanitizeSearchTerm(q) : "";

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let query = supabase
    .from("lost_found")
    .select(
      "id, user_id, type, title, description, location, image_url, status, created_at, profiles(full_name, email)",
    )
    .eq("type", type)
    .order("status", { ascending: true })
    .order("created_at", { ascending: false });

  if (search) {
    query = query.or(
      `title.ilike.%${search}%,description.ilike.%${search}%`,
    );
  }

  const { data: items } = await query;

  return (
    <main className="mx-auto max-w-5xl px-6 pb-16 pt-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Lost & Found</h1>
          <p className="mt-1 text-neutral-500 dark:text-neutral-400">
            Lost something? Found something? Reconnect it with its owner.
          </p>
        </div>
        <Link
          href={`/lost-found/new?type=${type}`}
          className="hidden shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-violet-500/20 transition hover:opacity-90 sm:inline-flex"
        >
          <Plus className="h-4 w-4" />
          Post Item
        </Link>
      </div>

      <Link
        href={`/lost-found/new?type=${type}`}
        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-violet-500/20 transition hover:opacity-90 sm:hidden"
      >
        <Plus className="h-4 w-4" />
        Post Item
      </Link>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex rounded-full border border-card-border bg-card p-1">
          <Link
            href={`/lost-found?type=lost${search ? `&q=${search}` : ""}`}
            className={`rounded-full px-5 py-1.5 text-sm font-medium transition ${
              type === "lost"
                ? "bg-gradient-to-r from-violet-600 to-pink-500 text-white"
                : "text-neutral-600 dark:text-neutral-300"
            }`}
          >
            Lost
          </Link>
          <Link
            href={`/lost-found?type=found${search ? `&q=${search}` : ""}`}
            className={`rounded-full px-5 py-1.5 text-sm font-medium transition ${
              type === "found"
                ? "bg-gradient-to-r from-violet-600 to-pink-500 text-white"
                : "text-neutral-600 dark:text-neutral-300"
            }`}
          >
            Found
          </Link>
        </div>

        <SearchBar
          action="/lost-found"
          placeholder="Search lost & found..."
          defaultValue={search}
          hiddenParams={{ type }}
        />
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
  );
}
