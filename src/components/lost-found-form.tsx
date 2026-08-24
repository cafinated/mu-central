"use client";

import { useActionState } from "react";
import { ImageUpload } from "@/components/image-upload";
import type { LostFoundFormState } from "@/lib/actions/lost-found";
import type { LostFoundItem, LostFoundType } from "@/lib/types";

const initialState: LostFoundFormState = { error: null };

export function LostFoundForm({
  action,
  defaultValues,
  defaultType,
  submitLabel,
}: {
  action: (
    prevState: LostFoundFormState,
    formData: FormData,
  ) => Promise<LostFoundFormState>;
  defaultValues?: Pick<
    LostFoundItem,
    "title" | "description" | "location" | "type" | "image_url"
  >;
  defaultType?: LostFoundType;
  submitLabel: string;
}) {
  const [state, formAction, isPending] = useActionState(
    action,
    initialState,
  );

  return (
    <form action={formAction} className="mt-6 space-y-4">
      <div>
        <span className="text-sm font-medium">This item is</span>
        <div className="mt-1 flex gap-2">
          {(["lost", "found"] as const).map((option) => (
            <label
              key={option}
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-neutral-300 px-3 py-2 text-sm font-medium capitalize has-checked:border-violet-500 has-checked:bg-violet-50 has-checked:text-violet-700 dark:border-neutral-700 dark:has-checked:bg-violet-950 dark:has-checked:text-violet-300"
            >
              <input
                type="radio"
                name="type"
                value={option}
                defaultChecked={
                  (defaultValues?.type ?? defaultType ?? "lost") === option
                }
                className="sr-only"
              />
              {option}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="title" className="text-sm font-medium">
          Title
        </label>
        <input
          id="title"
          name="title"
          required
          defaultValue={defaultValues?.title}
          placeholder="e.g. Black wallet near the library"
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
        <label htmlFor="location" className="text-sm font-medium">
          Location
        </label>
        <input
          id="location"
          name="location"
          defaultValue={defaultValues?.location ?? ""}
          placeholder="e.g. Main library, 2nd floor"
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-violet-500 dark:border-neutral-700 dark:bg-neutral-900"
        />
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
