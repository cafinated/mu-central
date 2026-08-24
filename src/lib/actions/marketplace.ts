"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type {
  MarketplaceCategory,
  MarketplaceCondition,
  MarketplaceStatus,
} from "@/lib/types";

export type MarketplaceFormState = {
  error: string | null;
};

const VALID_CATEGORIES: MarketplaceCategory[] = [
  "books",
  "electronics",
  "furniture",
  "other",
];
const VALID_CONDITIONS: MarketplaceCondition[] = ["new", "like_new", "used"];

export async function createListingAction(
  _prevState: MarketplaceFormState,
  formData: FormData,
): Promise<MarketplaceFormState> {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const priceRaw = String(formData.get("price") ?? "").trim();
  const category = String(
    formData.get("category") ?? "other",
  ) as MarketplaceCategory;
  const condition = String(
    formData.get("condition") ?? "used",
  ) as MarketplaceCondition;
  const imageUrl = String(formData.get("imageUrl") ?? "").trim();

  if (!title || !description || !priceRaw) {
    return { error: "Title, description, and price are required." };
  }

  const price = Number(priceRaw);
  if (!Number.isFinite(price) || price < 0) {
    return { error: "Enter a valid price." };
  }
  if (!VALID_CATEGORIES.includes(category)) {
    return { error: "Invalid category." };
  }
  if (!VALID_CONDITIONS.includes(condition)) {
    return { error: "Invalid condition." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase.from("marketplace").insert({
    user_id: user.id,
    title,
    description,
    price,
    category,
    condition,
    image_url: imageUrl || null,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/marketplace");
  redirect("/marketplace");
}

export async function updateListingAction(
  listingId: string,
  _prevState: MarketplaceFormState,
  formData: FormData,
): Promise<MarketplaceFormState> {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const priceRaw = String(formData.get("price") ?? "").trim();
  const category = String(
    formData.get("category") ?? "other",
  ) as MarketplaceCategory;
  const condition = String(
    formData.get("condition") ?? "used",
  ) as MarketplaceCondition;
  const imageUrl = String(formData.get("imageUrl") ?? "").trim();

  if (!title || !description || !priceRaw) {
    return { error: "Title, description, and price are required." };
  }

  const price = Number(priceRaw);
  if (!Number.isFinite(price) || price < 0) {
    return { error: "Enter a valid price." };
  }
  if (!VALID_CATEGORIES.includes(category)) {
    return { error: "Invalid category." };
  }
  if (!VALID_CONDITIONS.includes(condition)) {
    return { error: "Invalid condition." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("marketplace")
    .update({
      title,
      description,
      price,
      category,
      condition,
      image_url: imageUrl || null,
    })
    .eq("id", listingId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/marketplace");
  redirect("/marketplace");
}

export async function deleteListingAction(listingId: string) {
  const supabase = await createClient();
  await supabase.from("marketplace").delete().eq("id", listingId);
  revalidatePath("/marketplace");
}

export async function setListingStatusAction(
  listingId: string,
  status: MarketplaceStatus,
) {
  const supabase = await createClient();
  await supabase.from("marketplace").update({ status }).eq("id", listingId);
  revalidatePath("/marketplace");
}
