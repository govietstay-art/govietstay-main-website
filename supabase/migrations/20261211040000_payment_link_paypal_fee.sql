-- Optional PayPal / card processing fee per payment link (owner, 2026-12-11).
-- 0 = GoVietStay absorbs the fee (default). Staff switch it to 4.4 per link
-- when the guest has agreed to cover it. The booking is credited with
-- amount_vnd only; the fee is added on top of the PayPal charge.
alter table public.payment_links
  add column if not exists paypal_fee_percent numeric(4,2) not null default 0
  constraint payment_links_paypal_fee_percent_range check (paypal_fee_percent >= 0 and paypal_fee_percent <= 10);

comment on column public.payment_links.paypal_fee_percent is
  'PayPal/card processing fee added on top of amount_vnd for this link. 0 = absorbed by GoVietStay.';

-- Owner/Admin only, same rule as the booking-payment-admin edge function.
create or replace function public.admin_payment_link_fees()
returns table (link_id uuid, paypal_fee_percent numeric)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not exists (
    select 1 from public.staff_profiles s
    where s.auth_user_id = auth.uid() and s.active and s.role in ('owner', 'admin')
  ) then
    raise exception 'Owner/Admin access required' using errcode = '42501';
  end if;
  return query
    select l.id, l.paypal_fee_percent from public.payment_links l
    where l.status = 'active' and l.paypal_fee_percent > 0;
end;
$$;

create or replace function public.admin_set_payment_link_paypal_fee(p_link_id uuid, p_enabled boolean)
returns numeric
language plpgsql
security definer
set search_path = public
as $$
declare
  v_percent numeric(4,2) := case when p_enabled then 4.4 else 0 end;
begin
  if not exists (
    select 1 from public.staff_profiles s
    where s.auth_user_id = auth.uid() and s.active and s.role in ('owner', 'admin')
  ) then
    raise exception 'Owner/Admin access required' using errcode = '42501';
  end if;
  update public.payment_links
     set paypal_fee_percent = v_percent, updated_at = now()
   where id = p_link_id and status = 'active';
  if not found then
    raise exception 'Only an active payment link can be changed' using errcode = 'P0002';
  end if;
  return v_percent;
end;
$$;

revoke all on function public.admin_payment_link_fees() from public, anon;
revoke all on function public.admin_set_payment_link_paypal_fee(uuid, boolean) from public, anon;
grant execute on function public.admin_payment_link_fees() to authenticated;
grant execute on function public.admin_set_payment_link_paypal_fee(uuid, boolean) to authenticated;
