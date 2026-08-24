"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { NoticeCategory } from "@/lib/types";

export type NoticeFormState = {
  error: string | null;
};

const VALID_CATEGORIES: NoticeCategory[] = [
  "academic",
  "events",
  "urgent",
  "general",
];

export async function createNoticeAction(
  _prevState: NoticeFormState,
  formData: FormData,
): Promise<NoticeFormState> {
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const category = String(
    formData.get("category") ?? "general",
  ) as NoticeCategory;
  const isPinned = formData.get("isPinned") === "on";

  if (!title || !content) {
    return { error: "Title and content are required." };
  }
  if (!VALID_CATEGORIES.includes(category)) {
    return { error: "Invalid category." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase.from("notices").insert({
    user_id: user.id,
    title,
    content,
    category,
    is_pinned: isPinned,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/notices");
  redirect("/notices");
}

export async function updateNoticeAction(
  noticeId: string,
  _prevState: NoticeFormState,
  formData: FormData,
): Promise<NoticeFormState> {
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const category = String(
    formData.get("category") ?? "general",
  ) as NoticeCategory;
  const isPinned = formData.get("isPinned") === "on";

  if (!title || !content) {
    return { error: "Title and content are required." };
  }
  if (!VALID_CATEGORIES.includes(category)) {
    return { error: "Invalid category." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("notices")
    .update({ title, content, category, is_pinned: isPinned })
    .eq("id", noticeId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/notices");
  redirect("/notices");
}

export async function deleteNoticeAction(noticeId: string) {
  const supabase = await createClient();
  await supabase.from("notices").delete().eq("id", noticeId);
  revalidatePath("/notices");
}

export async function togglePinAction(noticeId: string, nextPinned: boolean) {
  const supabase = await createClient();
  await supabase
    .from("notices")
    .update({ is_pinned: nextPinned })
    .eq("id", noticeId);
  revalidatePath("/notices");
}
