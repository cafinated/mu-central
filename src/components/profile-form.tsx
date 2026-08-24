"use client";

import { useActionState } from "react";
import { ImageUpload } from "@/components/image-upload";
import {
  updateProfileAction,
  type ProfileFormState,
} from "@/lib/actions/profile";
import { YEAR_OPTIONS } from "@/lib/constants";

const initialState: ProfileFormState = { error: null };

export function ProfileForm({
  defaultValues,
}: {
  defaultValues: {
    full_name: string | null;
    branch: string | null;
    year: string | null;
    avatar_url: string | null;
  };
}) {
  const [state, formAction, isPending] = useActionState(
    updateProfileAction,
    initialState,
  );

  return (
    <form action={formAction} className="mt-6 space-y-4">
      <div>
        <span className="text-sm font-medium">Avatar</span>
        <div className="mt-1">
          <ImageUpload name="avatarUrl" defaultUrl={defaultValues.avatar_url} />
        </div>
      </div>

      <div>
        <label htmlFor="fullName" className="text-sm font-medium">
          Full name
        </label>
        <input
          id="fullName"
          name="fullName"
          required
          defaultValue={defaultValues.full_name ?? ""}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-violet-500 dark:border-neutral-700 dark:bg-neutral-900"
        />
      </div>

      <div>
        <label htmlFor="branch" className="text-sm font-medium">
          Branch
        </label>
        <input
          id="branch"
          name="branch"
          required
          defaultValue={defaultValues.branch ?? ""}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-violet-500 dark:border-neutral-700 dark:bg-neutral-900"
        />
      </div>

      <div>
        <label htmlFor="year" className="text-sm font-medium">
          Year
        </label>
        <select
          id="year"
          name="year"
          required
          defaultValue={defaultValues.year ?? ""}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-violet-500 dark:border-neutral-700 dark:bg-neutral-900"
        >
          <option value="" disabled>
            Select your year
          </option>
          {YEAR_OPTIONS.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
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
        {isPending ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}
