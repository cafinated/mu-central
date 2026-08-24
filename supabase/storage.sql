-- ============================================================
-- Storage bucket + RLS for post images
-- Shared by Lost & Found and Marketplace (and reused for
-- avatars later if you want — same pattern applies).
--
-- Run this in the Supabase SQL Editor.
-- ============================================================

insert into storage.buckets (id, name, public)
values ('post-images', 'post-images', true)
on conflict (id) do nothing;

-- Anyone can view images (bucket is public, this just also
-- covers API-level listing/reads).
create policy "post_images_select_all"
  on storage.objects for select
  to public
  using (bucket_id = 'post-images');

-- Authenticated users can upload, but only into a folder named
-- after their own user id (e.g. "<uid>/<filename>.jpg"). This is
-- enforced below and is the ownership boundary for update/delete.
create policy "post_images_insert_own_folder"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'post-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "post_images_update_own"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'post-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "post_images_delete_own"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'post-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
