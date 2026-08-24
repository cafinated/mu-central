"use client";

import { useActionState } from "react";
import { NOTICE_CATEGORIES } from "@/lib/constants";
import type { NoticeFormState } from "@/lib/actions/notices";
import type { Notice } from "@/lib/types";

const initialState: NoticeFormState = { error: null };

export function NoticeForm({
  action,
  defaultValues,
  submitLabel,
}: {
  action: (
    prevState: NoticeFormState,
    formData: FormData,
  ) => Promise<NoticeFormState>;
  defaultValues?: Pick<Notice, "title" | "content" | "category" | "is_pinned">;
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
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-violet-500 dark:border-neutral-700 dark:bg-neutral-900"
        />
      </div>

      <div>
        <label htmlFor="content" className="text-sm font-medium">
          Content
        </label>
        <textarea
          id="content"
          name="content"
          required
          rows={5}
          defaultValue={defaultValues?.content}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-violet-500 dark:border-neutral-700 dark:bg-neutral-900"
        />
      </div>

      <div>
        <label htmlFor="category" className="text-sm font-medium">
          Category
        </label>
        <select
          id="category"
          name="category"
          defaultValue={defaultValues?.category ?? "general"}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-violet-500 dark:border-neutral-700 dark:bg-neutral-900"
        >
          {NOTICE_CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      <label className="flex items-center gap-2 text-sm font-medium">
        <input
          type="checkbox"
          name="isPinned"
          defaultChecked={defaultValues?.is_pinned}
          className="h-4 w-4 rounded border-neutral-300 text-violet-600 focus:ring-violet-500"
        />
        Pin to top
      </label>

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
