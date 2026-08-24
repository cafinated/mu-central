import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { updateLostFoundAction } from "@/lib/actions/lost-found";
import { LostFoundForm } from "@/components/lost-found-form";

export default async function EditLostFoundPage({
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

  const { data: item } = await supabase
    .from("lost_found")
    .select("id, user_id, title, description, location, type, image_url")
    .eq("id", id)
    .maybeSingle();

  if (!item) {
    notFound();
  }
  if (item.user_id !== user.id) {
    redirect("/lost-found");
  }

  const boundAction = updateLostFoundAction.bind(null, item.id);

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <Link
        href="/lost-found"
        className="text-sm font-medium text-neutral-500 transition hover:text-neutral-900 dark:hover:text-white"
      >
        ← Back to Lost & Found
      </Link>

      <h1 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
        Edit item
      </h1>

      <LostFoundForm
        action={boundAction}
        defaultValues={item}
        submitLabel="Save changes"
      />
    </div>
  );
}
