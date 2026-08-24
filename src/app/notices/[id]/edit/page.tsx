import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { updateNoticeAction } from "@/lib/actions/notices";
import { NoticeForm } from "@/components/notice-form";

export default async function EditNoticePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login");
  }

  const { data: notice } = await supabase
    .from("notices")
    .select("id, user_id, title, content, category, is_pinned")
    .eq("id", id)
    .maybeSingle();

  if (!notice) {
    notFound();
  }
  if (notice.user_id !== user.id) {
    redirect("/notices");
  }

  const boundAction = updateNoticeAction.bind(null, notice.id);

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <Link
        href="/notices"
        className="text-sm font-medium text-neutral-500 transition hover:text-neutral-900 dark:hover:text-white"
      >
        ← Back to notices
      </Link>

      <h1 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
        Edit notice
      </h1>

      <NoticeForm
        action={boundAction}
        defaultValues={notice}
        submitLabel="Save changes"
      />
    </div>
  );
}
