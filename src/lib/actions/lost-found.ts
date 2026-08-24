"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { LostFoundStatus, LostFoundType } from "@/lib/types";

export type LostFoundFormState = {
  error: string | null;
};

const VALID_TYPES: LostFoundType[] = ["lost", "found"];

export async function createLostFoundAction(
  _prevState: LostFoundFormState,
  formData: FormData,
): Promise<LostFoundFormState> {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const type = String(formData.get("type") ?? "lost") as LostFoundType;
  const imageUrl = String(formData.get("imageUrl") ?? "").trim();

  if (!title || !description) {
    return { error: "Title and description are required." };
  }
  if (!VALID_TYPES.includes(type)) {
    return { error: "Invalid type." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase.from("lost_found").insert({
    user_id: user.id,
    type,
    title,
    description,
    location: location || null,
    image_url: imageUrl || null,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/lost-found");
  redirect("/lost-found");
}

export async function updateLostFoundAction(
  itemId: string,
  _prevState: LostFoundFormState,
  formData: FormData,
): Promise<LostFoundFormState> {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const type = String(formData.get("type") ?? "lost") as LostFoundType;
  const imageUrl = String(formData.get("imageUrl") ?? "").trim();

  if (!title || !description) {
    return { error: "Title and description are required." };
  }
  if (!VALID_TYPES.includes(type)) {
    return { error: "Invalid type." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("lost_found")
    .update({
      title,
      description,
      location: location || null,
      type,
      image_url: imageUrl || null,
    })
    .eq("id", itemId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/lost-found");
  redirect("/lost-found");
}

export async function deleteLostFoundAction(itemId: string) {
  const supabase = await createClient();
  await supabase.from("lost_found").delete().eq("id", itemId);
  revalidatePath("/lost-found");
}

export async function setLostFoundStatusAction(
  itemId: string,
  status: LostFoundStatus,
) {
  const supabase = await createClient();
  await supabase.from("lost_found").update({ status }).eq("id", itemId);
  revalidatePath("/lost-found");
}
