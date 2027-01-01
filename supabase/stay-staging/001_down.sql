-- Undo 001_stay_alliance_p0.sql on STAGING. Removes only stay_* objects.
drop policy if exists stay_photos_read on storage.objects;
drop policy if exists stay_photos_insert on storage.objects;
drop policy if exists stay_photos_delete on storage.objects;
delete from storage.objects where bucket_id = 'stay-alliance-private';
delete from storage.buckets where id = 'stay-alliance-private';
drop function if exists public.stay_photo_ok(text,boolean);
drop function if exists public.stay_set_availability(uuid,text,jsonb), public.stay_start_revision(uuid), public.stay_reject(uuid,text),
  public.stay_approve(uuid,text), public.stay_return(uuid,jsonb), public.stay_submit(uuid), public.stay_save_draft(uuid,jsonb,int),
  public.stay_key_paths(text), public.stay_create_submission(jsonb), public.stay_bootstrap(), public.stay_can_edit(uuid),
  public.stay_can_read(uuid), public.stay_is_admin();
drop table if exists public.stay_history, public.stay_availability, public.stay_submissions, public.stay_admins, public.stay_members, public.stay_orgs;
