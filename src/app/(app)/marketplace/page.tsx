import Link from "next/link";
import { Plus, ShoppingBag } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { MARKETPLACE_CATEGORIES, sanitizeSearchTerm } from "@/lib/constants";
import { CategoryPill } from "@/components/category-pill";
import { EmptyState } from "@/components/empty-state";
import { MarketplaceCard } from "@/components/marketplace-card";
import { SearchBar } from "@/components/search-bar";
import type { MarketplaceCategory, MarketplaceListing } from "@/lib/types";

function buildHref(params: {
  category?: string;
  sort?: string;
  q?: string;
}) {
  const search = new URLSearchParams();
  if (params.category && params.category !== "all")
    search.set("category", params.category);
  if (params.sort) search.set("sort", params.sort);
  if (params.q) search.set("q", params.q);
  const qs = search.toString();
  return `/marketplace${qs ? `?${qs}` : ""}`;
}

export default async function MarketplacePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string; q?: string }>;
}) {
  const { category, sort, q } = await searchParams;
  const sortByPrice = sort === "price";
  const search = q ? sanitizeSearchTerm(q) : "";

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let query = supabase
    .from("marketplace")
    .select(
      "id, user_id, title, description, price, category, condition, image_url, status, created_at, profiles(full_name)",
    )
    .order("status", { ascending: true });

  query = sortByPrice
    ? query.order("price", { ascending: true })
    : query.order("created_at", { ascending: false });

  if (category && category !== "all") {
    query = query.eq("category", category as MarketplaceCategory);
  }
  if (search) {
    query = query.or(
      `title.ilike.%${search}%,description.ilike.%${search}%`,
    );
  }

  const { data: listings } = await query;

  return (
    <main className="mx-auto max-w-5xl px-6 pb-16 pt-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Buy & Sell</h1>
          <p className="mt-1 text-neutral-500 dark:text-neutral-400">
            Books, electronics, furniture — buy and sell within campus.
          </p>
        </div>
        <Link
          href="/marketplace/new"
          className="hidden shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-violet-500/20 transition hover:opacity-90 sm:inline-flex"
        >
          <Plus className="h-4 w-4" />
          New Listing
        </Link>
      </div>

      <Link
        href="/marketplace/new"
        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-violet-500/20 transition hover:opacity-90 sm:hidden"
      >
        <Plus className="h-4 w-4" />
        New Listing
      </Link>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <CategoryPill
            href={buildHref({ sort, q: search })}
            active={!category || category === "all"}
            label="All"
          />
          {MARKETPLACE_CATEGORIES.map((c) => (
            <CategoryPill
              key={c.value}
              href={buildHref({ category: c.value, sort, q: search })}
              active={category === c.value}
              label={c.label}
            />
          ))}
        </div>

        <SearchBar
          action="/marketplace"
          placeholder="Search marketplace..."
          defaultValue={search}
          hiddenParams={{ category, sort }}
        />
      </div>

      <div className="mt-4 flex rounded-full border border-card-border bg-card p-1 text-sm w-fit">
        <Link
          href={buildHref({ category, q: search })}
          className={`rounded-full px-4 py-1.5 font-medium transition ${
            !sortByPrice
              ? "bg-gradient-to-r from-violet-600 to-pink-500 text-white"
              : "text-neutral-600 dark:text-neutral-300"
          }`}
        >
          Newest
        </Link>
        <Link
          href={buildHref({ category, sort: "price", q: search })}
          className={`rounded-full px-4 py-1.5 font-medium transition ${
            sortByPrice
              ? "bg-gradient-to-r from-violet-600 to-pink-500 text-white"
              : "text-neutral-600 dark:text-neutral-300"
          }`}
        >
          Price
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {!listings || listings.length === 0 ? (
          <div className="sm:col-span-2 lg:col-span-3">
            <EmptyState
              icon={ShoppingBag}
              title="No listings yet"
              description="Have something to sell? Be the first to list it."
            />
          </div>
        ) : (
          listings.map((listing) => (
            <MarketplaceCard
              key={listing.id}
              listing={listing as unknown as MarketplaceListing}
              isOwner={user?.id === listing.user_id}
            />
          ))
        )}
      </div>
    </main>
  );
}
