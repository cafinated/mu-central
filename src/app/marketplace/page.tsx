import Link from "next/link";
import { Plus, ShoppingBag } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { MARKETPLACE_CATEGORIES } from "@/lib/constants";
import { CategoryPill } from "@/components/category-pill";
import { EmptyState } from "@/components/empty-state";
import { MarketplaceCard } from "@/components/marketplace-card";
import type { MarketplaceCategory, MarketplaceListing } from "@/lib/types";

export default async function MarketplacePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string }>;
}) {
  const { category, sort } = await searchParams;
  const sortByPrice = sort === "price";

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

  const { data: listings } = await query;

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
          href="/marketplace/new"
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-violet-500/20 transition hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          New Listing
        </Link>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-16">
        <h1 className="font-display text-3xl font-bold">Buy & Sell</h1>
        <p className="mt-1 text-neutral-500 dark:text-neutral-400">
          Books, electronics, furniture — buy and sell within campus.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <CategoryPill
              href={`/marketplace${sort ? `?sort=${sort}` : ""}`}
              active={!category || category === "all"}
              label="All"
            />
            {MARKETPLACE_CATEGORIES.map((c) => (
              <CategoryPill
                key={c.value}
                href={`/marketplace?category=${c.value}${sort ? `&sort=${sort}` : ""}`}
                active={category === c.value}
                label={c.label}
              />
            ))}
          </div>

          <div className="flex rounded-full border border-card-border bg-card p-1 text-sm">
            <Link
              href={`/marketplace${category ? `?category=${category}` : ""}`}
              className={`rounded-full px-4 py-1.5 font-medium transition ${
                !sortByPrice
                  ? "bg-gradient-to-r from-violet-600 to-pink-500 text-white"
                  : "text-neutral-600 dark:text-neutral-300"
              }`}
            >
              Newest
            </Link>
            <Link
              href={`/marketplace?sort=price${category ? `&category=${category}` : ""}`}
              className={`rounded-full px-4 py-1.5 font-medium transition ${
                sortByPrice
                  ? "bg-gradient-to-r from-violet-600 to-pink-500 text-white"
                  : "text-neutral-600 dark:text-neutral-300"
              }`}
            >
              Price
            </Link>
          </div>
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
    </div>
  );
}
