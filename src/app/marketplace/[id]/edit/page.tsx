import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { updateListingAction } from "@/lib/actions/marketplace";
import { MarketplaceForm } from "@/components/marketplace-form";

export default async function EditListingPage({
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

  const { data: listing } = await supabase
    .from("marketplace")
    .select("id, user_id, title, description, price, category, condition, image_url")
    .eq("id", id)
    .maybeSingle();

  if (!listing) {
    notFound();
  }
  if (listing.user_id !== user.id) {
    redirect("/marketplace");
  }

  const boundAction = updateListingAction.bind(null, listing.id);

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <Link
        href="/marketplace"
        className="text-sm font-medium text-neutral-500 transition hover:text-neutral-900 dark:hover:text-white"
      >
        ← Back to Marketplace
      </Link>

      <h1 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
        Edit listing
      </h1>

      <MarketplaceForm
        action={boundAction}
        defaultValues={listing}
        submitLabel="Save changes"
      />
    </div>
  );
}
