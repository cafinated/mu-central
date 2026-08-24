"use client";

import { useActionState } from "react";
import { ImageUpload } from "@/components/image-upload";
import { MARKETPLACE_CATEGORIES, MARKETPLACE_CONDITIONS } from "@/lib/constants";
import type { MarketplaceFormState } from "@/lib/actions/marketplace";
import type { MarketplaceListing } from "@/lib/types";

const initialState: MarketplaceFormState = { error: null };

export function MarketplaceForm({
  action,
  defaultValues,
  submitLabel,
}: {
  action: (
    prevState: MarketplaceFormState,
    formData: FormData,
  ) => Promise<MarketplaceFormState>;
  defaultValues?: Pick<
    MarketplaceListing,
    "title" | "description" | "price" | "category" | "condition" | "image_url"
  >;
  submitLabel: string;
}) {
  const [state, formAction, isPending] = useActionState(
    action,
    initialState,
  );

  return (
    <form action={formAction} className="mt-6 space-y-4">
      <div>
        <label htmlFor="title" className="text-sm font-medium">
          Title
        </label>
        <input
          id="title"
          name="title"
          required
          defaultValue={defaultValues?.title}
          placeholder="e.g. Data Structures textbook"
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-violet-500 dark:border-neutral-700 dark:bg-neutral-900"
        />
      </div>

      <div>
        <label htmlFor="description" className="text-sm font-medium">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={4}
          defaultValue={defaultValues?.description}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-violet-500 dark:border-neutral-700 dark:bg-neutral-900"
        />
      </div>

      <div>
        <label htmlFor="price" className="text-sm font-medium">
          Price (₹)
        </label>
        <input
          id="price"
          name="price"
          type="number"
          min="0"
          step="1"
          required
          defaultValue={defaultValues?.price}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-violet-500 dark:border-neutral-700 dark:bg-neutral-900"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="category" className="text-sm font-medium">
            Category
          </label>
          <select
            id="category"
            name="category"
            defaultValue={defaultValues?.category ?? "other"}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-violet-500 dark:border-neutral-700 dark:bg-neutral-900"
          >
            {MARKETPLACE_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="condition" className="text-sm font-medium">
            Condition
          </label>
          <select
            id="condition"
            name="condition"
            defaultValue={defaultValues?.condition ?? "used"}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-violet-500 dark:border-neutral-700 dark:bg-neutral-900"
          >
            {MARKETPLACE_CONDITIONS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <span className="text-sm font-medium">Photo (optional)</span>
        <div className="mt-1">
          <ImageUpload name="imageUrl" defaultUrl={defaultValues?.image_url} />
        </div>
      </div>

      {state.error && (
        <p className="text-sm text-red-600 dark:text-red-400">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-gradient-to-r from-violet-600 to-pink-500 px-4 py-2 font-medium text-white transition hover:opacity-90 disabled:opacity-50 sm:w-auto"
      >
        {isPending ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
