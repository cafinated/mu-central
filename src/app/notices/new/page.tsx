import Link from "next/link";
import { createNoticeAction } from "@/lib/actions/notices";
import { NoticeForm } from "@/components/notice-form";

export default function NewNoticePage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <Link
        href="/notices"
        className="text-sm font-medium text-neutral-500 transition hover:text-neutral-900 dark:hover:text-white"
      >
        ← Back to notices
      </Link>

      <h1 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
        Post a notice
      </h1>

      <NoticeForm action={createNoticeAction} submitLabel="Post notice" />
    </div>
  );
}
