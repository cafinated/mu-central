"use client";

import Image from "next/image";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import {
  deleteListingAction,
  setListingStatusAction,
} from "@/lib/actions/marketplace";
import {
  MARKETPLACE_CATEGORY_LABELS,
  MARKETPLACE_CONDITION_LABELS,
  formatPriceINR,
} from "@/lib/constants";
import type { MarketplaceListing } from "@/lib/types";

export function MarketplaceCard({
  listing,
  isOwner,
}: {
  listing: MarketplaceListing;
  isOwner: boolean;
}) {
  const isSold = listing.status === "sold";

  return (
    <article
      className={`overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:shadow-md ${
        isSold ? "border-card-border opacity-60" : "border-card-border"
      }`}
    >
      <div className="relative h-44 w-full bg-neutral-100 dark:bg-neutral-900">
        {listing.image_url ? (
          <Image
            src={listing.image_url}
            alt={listing.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-neutral-400">
            No photo
          </div>
        )}
        {isSold && (
          <div className="absolute left-3 top-3 rounded-full bg-neutral-900/80 px-2.5 py-0.5 text-xs font-medium text-white">
            Sold
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
              {MARKETPLACE_CATEGORY_LABELS[listing.category]}
            </span>
            <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-medium text-violet-700 dark:bg-violet-950 dark:text-violet-300">
              {MARKETPLACE_CONDITION_LABELS[listing.condition]}
            </span>
          </div>

          {isOwner && (
            <div className="flex shrink-0 items-center gap-1">
              <Link
                href={`/marketplace/${listing.id}/edit`}
                title="Edit"
                className="rounded-lg p-1.5 text-neutral-400 transition hover:bg-neutral-100 hover:text-violet-600 dark:hover:bg-neutral-800"
              >
                <Pencil className="h-4 w-4" />
              </Link>
              <form
                action={deleteListingAction.bind(null, listing.id)}
                onSubmit={(event) => {
                  if (!confirm("Delete this listing?")) {
                    event.preventDefault();
                  }
                }}
              >
                <button
                  type="submit"
                  title="Delete"
                  className="rounded-lg p-1.5 text-neutral-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </form>
            </div>
          )}
        </div>

        <h3 className="mt-3 font-display text-lg font-semibold">
          {listing.title}
        </h3>
        <p className="mt-1 bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-lg font-bold text-transparent">
          {formatPriceINR(listing.price)}
        </p>
        <p className="mt-1.5 line-clamp-2 text-sm text-neutral-600 dark:text-neutral-300">
          {listing.description}
        </p>

        <p className="mt-3 text-xs text-neutral-400">
          Listed by {listing.profiles?.full_name ?? "Unknown"}
        </p>

        {isOwner && (
          <form
            action={setListingStatusAction.bind(
              null,
              listing.id,
              isSold ? "available" : "sold",
            )}
            className="mt-4"
          >
            <button
              type="submit"
              className="rounded-lg border border-card-border px-3 py-1.5 text-sm font-medium transition hover:border-violet-400 hover:text-violet-600"
            >
              {isSold ? "Mark as available" : "Mark as sold"}
            </button>
          </form>
        )}
      </div>
    </article>
  );
}
