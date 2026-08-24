"use client";

import { useActionState } from "react";
import {
  completeProfileAction,
  type ProfileFormState,
} from "@/lib/actions/profile";

const initialState: ProfileFormState = { error: null };

const YEAR_OPTIONS = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
  "5th Year",
];

export default function CompleteProfilePage() {
  const [state, formAction, isPending] = useActionState(
    completeProfileAction,
    initialState,
  );

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-12">
      <h1 className="font-display text-3xl font-bold">Complete your profile</h1>
      <p className="mt-2 text-sm text-neutral-500">
        Tell us a bit about yourself before you start posting.
      </p>

      <form action={formAction} className="mt-8 space-y-4">
        <div>
          <label htmlFor="fullName" className="text-sm font-medium">
            Full name
          </label>
          <input
            id="fullName"
            name="fullName"
            required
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
            placeholder="e.g. Computer Science"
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
            defaultValue=""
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
          className="w-full rounded-lg bg-gradient-to-r from-violet-600 to-pink-500 px-4 py-2 font-medium text-white transition hover:opacity-90 disabled:opacity-50"
        >
          {isPending ? "Saving..." : "Save and continue"}
        </button>
      </form>
    </main>
  );
}
