"use client";

import Link from "next/link";
import { Pin, Pencil, Trash2 } from "lucide-react";
import { deleteNoticeAction, togglePinAction } from "@/lib/actions/notices";
import { NOTICE_CATEGORY_LABELS, NOTICE_CATEGORY_STYLES } from "@/lib/constants";
import type { Notice } from "@/lib/types";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function NoticeCard({
  notice,
  isOwner,
}: {
  notice: Notice;
  isOwner: boolean;
}) {
  return (
    <article
      className={`rounded-2xl border bg-card p-5 shadow-sm transition hover:shadow-md sm:p-6 ${
        notice.is_pinned
          ? "border-violet-300 dark:border-violet-800"
          : "border-card-border"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {notice.is_pinned && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-2.5 py-0.5 text-xs font-medium text-white">
              <Pin className="h-3 w-3" /> Pinned
            </span>
          )}
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${NOTICE_CATEGORY_STYLES[notice.category]}`}
          >
            {NOTICE_CATEGORY_LABELS[notice.category]}
          </span>
        </div>

        {isOwner && (
          <div className="flex shrink-0 items-center gap-1">
            <form action={togglePinAction.bind(null, notice.id, !notice.is_pinned)}>
              <button
                type="submit"
                title={notice.is_pinned ? "Unpin" : "Pin"}
                className="rounded-lg p-1.5 text-neutral-400 transition hover:bg-neutral-100 hover:text-violet-600 dark:hover:bg-neutral-800"
              >
                <Pin className="h-4 w-4" />
              </button>
            </form>
            <Link
              href={`/notices/${notice.id}/edit`}
              title="Edit"
              className="rounded-lg p-1.5 text-neutral-400 transition hover:bg-neutral-100 hover:text-violet-600 dark:hover:bg-neutral-800"
            >
              <Pencil className="h-4 w-4" />
            </Link>
            <form
              action={deleteNoticeAction.bind(null, notice.id)}
              onSubmit={(event) => {
                if (!confirm("Delete this notice?")) {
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
        {notice.title}
      </h3>
      <p className="mt-1.5 whitespace-pre-wrap text-sm text-neutral-600 dark:text-neutral-300">
        {notice.content}
      </p>

      <p className="mt-4 text-xs text-neutral-400">
        Posted by {notice.profiles?.full_name ?? "Unknown"} ·{" "}
        {formatDate(notice.created_at)}
      </p>
    </article>
  );
}
