-- REVIEW ONLY: additive schema proposal; generate a timestamped migration with the Supabase CLI before applying.
-- Existing rows remain NULL and keep their existing VND behavior.
begin;
alter table public.bookings
  add column quoted_total_usd numeric(14,2),
  add column quoted_deposit_usd numeric(14,2),
  add column quote_total_vnd bigint,
  add column quote_deposit_vnd bigint,
  add column quote_vnd_per_usd numeric(20,8),
  add column quote_locked_at timestamptz,
  add constraint booking_usd_quote_complete check (
    (quoted_total_usd is null and quoted_deposit_usd is null and quote_total_vnd is null and quote_deposit_vnd is null and quote_vnd_per_usd is null and quote_locked_at is null)
    or (quoted_total_usd is not null and quoted_deposit_usd is not null and quote_total_vnd is not null and quote_deposit_vnd is not null and quote_vnd_per_usd is not null and quote_locked_at is not null
      and quoted_total_usd > 0 and quoted_deposit_usd between 0 and quoted_total_usd
      and quote_total_vnd > 0 and quote_deposit_vnd between 0 and quote_total_vnd
      and quote_vnd_per_usd > 0
      and abs(quote_vnd_per_usd - quote_total_vnd / quoted_total_usd) < 0.000001
      and ((quote_deposit_vnd=0)=(quoted_deposit_usd=0))
      and ((quote_deposit_vnd=quote_total_vnd)=(quoted_deposit_usd=quoted_total_usd)))
  );
alter table public.payment_links
  add column quoted_amount_usd numeric(14,2),
  add constraint payment_link_usd_amount_positive check (quoted_amount_usd is null or quoted_amount_usd > 0);
commit;
-- No change to existing RLS, permissions, finance views, amounts, or statuses.
