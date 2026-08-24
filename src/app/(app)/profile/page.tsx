import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProfileForm } from "@/components/profile-form";

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, branch, year, avatar_url, email")
    .eq("id", user.id)
    .maybeSingle();

  return (
    <main className="mx-auto max-w-2xl px-6 pb-16 pt-6">
      <h1 className="font-display text-3xl font-bold">Your profile</h1>
      <p className="mt-1 text-neutral-500 dark:text-neutral-400">
        {profile?.email ?? user.email}
      </p>

      <ProfileForm
        defaultValues={{
          full_name: profile?.full_name ?? null,
          branch: profile?.branch ?? null,
          year: profile?.year ?? null,
          avatar_url: profile?.avatar_url ?? null,
        }}
      />
    </main>
  );
}
