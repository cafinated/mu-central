"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Pencil, Trash2 } from "lucide-react";
import {
  deleteLostFoundAction,
  setLostFoundStatusAction,
} from "@/lib/actions/lost-found";
import type { LostFoundItem } from "@/lib/types";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function LostFoundCard({
  item,
  isOwner,
}: {
  item: LostFoundItem;
  isOwner: boolean;
}) {
  const [showContact, setShowContact] = useState(false);
  const isResolved = item.status === "resolved";

  return (
    <article
      className={`overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:shadow-md ${
        isResolved ? "border-card-border opacity-60" : "border-card-border"
      }`}
    >
      {item.image_url && (
        <div className="relative h-44 w-full bg-neutral-100 dark:bg-neutral-900">
          <Image
            src={item.image_url}
            alt={item.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 33vw"
          />
        </div>
      )}

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                item.type === "lost"
                  ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                  : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
              }`}
            >
              {item.type === "lost" ? "Lost" : "Found"}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                isResolved
                  ? "bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400"
                  : "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
              }`}
            >
              {isResolved ? "Resolved" : "Open"}
            </span>
          </div>

          {isOwner && (
            <div className="flex shrink-0 items-center gap-1">
              <Link
                href={`/lost-found/${item.id}/edit`}
                title="Edit"
                className="rounded-lg p-1.5 text-neutral-400 transition hover:bg-neutral-100 hover:text-violet-600 dark:hover:bg-neutral-800"
              >
                <Pencil className="h-4 w-4" />
              </Link>
              <form
                action={deleteLostFoundAction.bind(null, item.id)}
                onSubmit={(event) => {
                  if (!confirm("Delete this item?")) {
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
          {item.title}
        </h3>
        <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-300">
          {item.description}
        </p>

        {item.location && (
          <p className="mt-2 flex items-center gap-1 text-xs text-neutral-500">
            <MapPin className="h-3.5 w-3.5" />
            {item.location}
          </p>
        )}

        <p className="mt-3 text-xs text-neutral-400">
          Posted by {item.profiles?.full_name ?? "Unknown"} ·{" "}
          {formatDate(item.created_at)}
        </p>

        <div className="mt-4 flex items-center gap-2">
          {isOwner ? (
            <form
              action={setLostFoundStatusAction.bind(
                null,
                item.id,
                isResolved ? "open" : "resolved",
              )}
            >
              <button
                type="submit"
                className="rounded-lg border border-card-border px-3 py-1.5 text-sm font-medium transition hover:border-violet-400 hover:text-violet-600"
              >
                {isResolved ? "Reopen" : "Mark as resolved"}
              </button>
            </form>
          ) : !isResolved ? (
            showContact ? (
              <a
                href={`mailto:${item.profiles?.email ?? ""}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-pink-500 px-3 py-1.5 text-sm font-medium text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                {item.profiles?.email ?? "No email on file"}
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setShowContact(true)}
                className="rounded-lg border border-card-border px-3 py-1.5 text-sm font-medium transition hover:border-violet-400 hover:text-violet-600"
              >
                {item.type === "lost" ? "I found this" : "This is mine"}
              </button>
            )
          ) : null}
        </div>
      </div>
    </article>
  );
}
