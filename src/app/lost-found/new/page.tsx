import Link from "next/link";
import { createLostFoundAction } from "@/lib/actions/lost-found";
import { LostFoundForm } from "@/components/lost-found-form";
import type { LostFoundType } from "@/lib/types";

export default async function NewLostFoundPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type: rawType } = await searchParams;
  const defaultType: LostFoundType = rawType === "found" ? "found" : "lost";

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <Link
        href="/lost-found"
        className="text-sm font-medium text-neutral-500 transition hover:text-neutral-900 dark:hover:text-white"
      >
        ← Back to Lost & Found
      </Link>

      <h1 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
        Post an item
      </h1>

      <LostFoundForm
        action={createLostFoundAction}
        defaultType={defaultType}
        submitLabel="Post item"
      />
    </div>
  );
}
