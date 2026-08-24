import Link from "next/link";
import { Bell, Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { NOTICE_CATEGORIES, sanitizeSearchTerm } from "@/lib/constants";
import { CategoryPill } from "@/components/category-pill";
import { EmptyState } from "@/components/empty-state";
import { NoticeCard } from "@/components/notice-card";
import { SearchBar } from "@/components/search-bar";
import type { Notice, NoticeCategory } from "@/lib/types";

export default async function NoticesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;
  const search = q ? sanitizeSearchTerm(q) : "";

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let query = supabase
    .from("notices")
    .select(
      "id, user_id, title, content, category, is_pinned, created_at, profiles(full_name)",
    )
    .order("is_pinned", { ascending: false })
    .order("created_at", { ascending: false });

  if (category && category !== "all") {
    query = query.eq("category", category as NoticeCategory);
  }
  if (search) {
    query = query.or(`title.ilike.%${search}%,content.ilike.%${search}%`);
  }

  const { data: notices } = await query;

  return (
    <main className="mx-auto max-w-4xl px-6 pb-16 pt-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Notice Board</h1>
          <p className="mt-1 text-neutral-500 dark:text-neutral-400">
            Academic updates, events, and campus announcements.
          </p>
        </div>
        <Link
          href="/notices/new"
          className="hidden shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-violet-500/20 transition hover:opacity-90 sm:inline-flex"
        >
          <Plus className="h-4 w-4" />
          New Notice
        </Link>
      </div>

      <Link
        href="/notices/new"
        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-violet-500/20 transition hover:opacity-90 sm:hidden"
      >
        <Plus className="h-4 w-4" />
        New Notice
      </Link>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <CategoryPill
            href={`/notices${search ? `?q=${search}` : ""}`}
            active={!category || category === "all"}
            label="All"
          />
          {NOTICE_CATEGORIES.map((c) => (
            <CategoryPill
              key={c.value}
              href={`/notices?category=${c.value}${search ? `&q=${search}` : ""}`}
              active={category === c.value}
              label={c.label}
            />
          ))}
        </div>

        <SearchBar
          action="/notices"
          placeholder="Search notices..."
          defaultValue={search}
          hiddenParams={{ category }}
        />
      </div>

      <div className="mt-8 space-y-4">
        {!notices || notices.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="No notices yet"
            description="Be the first to post something the campus should know about."
          />
        ) : (
          notices.map((notice) => (
            <NoticeCard
              key={notice.id}
              notice={notice as unknown as Notice}
              isOwner={user?.id === notice.user_id}
            />
          ))
        )}
      </div>
    </main>
  );
}
