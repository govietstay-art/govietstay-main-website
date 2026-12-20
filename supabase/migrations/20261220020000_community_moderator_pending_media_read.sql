-- GVS-COMMUNITY-2027: let community moderators open photos attached to community posts
-- while those posts are still pending review.
-- Least privilege:
--   * SELECT only (no insert/update/delete for moderators).
--   * Only authenticated users listed in public.gvs_community_moderators.
--   * Only objects in the private bucket gvs-community-images that a community post references.
--   * Anonymous visitors and other members gain nothing; existing policies are unchanged.
-- Rollback: drop policy "community media moderators read referenced" on storage.objects;

drop policy if exists "community media moderators read referenced" on storage.objects;
create policy "community media moderators read referenced" on storage.objects
  for select to authenticated using (
    bucket_id = 'gvs-community-images'
    and exists (
      select 1 from public.gvs_community_moderators m
      where m.user_id = (select auth.uid())
    )
    and exists (
      select 1 from public.gvs_community_posts p
      where p.image_path = storage.objects.name
    )
  );
