import Link from "next/link";
import { createListingAction } from "@/lib/actions/marketplace";
import { MarketplaceForm } from "@/components/marketplace-form";

export default function NewListingPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <Link
        href="/marketplace"
        className="text-sm font-medium text-neutral-500 transition hover:text-neutral-900 dark:hover:text-white"
      >
        ← Back to Marketplace
      </Link>

      <h1 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
        Create a listing
      </h1>

      <MarketplaceForm action={createListingAction} submitLabel="Post listing" />
    </div>
  );
}
