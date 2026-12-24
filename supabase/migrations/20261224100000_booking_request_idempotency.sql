-- One guest action = one request (ops-hub #16, David 24 Dec 2026).
-- A guest who presses send again after a lost response gets the first code back.
-- Two different requests from one guest (other tour, date, option or group) are still both stored.
-- Tour dates are compared with today in Vietnam (was the UTC day: until 07:00 ICT it accepted
-- yesterday).
-- Additive: nullable columns and two unique indexes; signatures, other validation, quotas and grants of
-- both functions are unchanged. Payloads without an id behave exactly as before.
-- The Edge Functions gvs-public-inquiry and phu-quoc-pilot-intake already forward the whole payload
-- and need no change.
-- NOT APPLIED. Owner applies after David's approval, before or after the website release.
-- Rollback: run supabase/rollback/20261224100000_booking_request_idempotency.down.sql (previous
-- bodies of both functions, as deployed on 24 Dec 2026).

alter table public.gvs_public_inquiries add column if not exists request_id uuid;
create unique index if not exists gvs_public_inquiries_request_id_key
  on public.gvs_public_inquiries (request_id) where request_id is not null;

alter table public.booking_intake_pilot_rate_limits
  add column if not exists request_id uuid,
  add column if not exists booking_code text;
create unique index if not exists booking_intake_pilot_request_id_key
  on public.booking_intake_pilot_rate_limits (request_id) where request_id is not null;

CREATE OR REPLACE FUNCTION public.gvs_submit_public_inquiry(p_ip_hash text, p_phone_hash text, p_payload jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
declare v_id uuid;v_code text;v_date date;v_adults int;v_children int;v_attr jsonb;v_req uuid;
begin
 if auth.role() is distinct from 'service_role' then raise exception 'unauthorized'; end if;
 if p_ip_hash !~ '^[a-f0-9]{64}$' or p_phone_hash !~ '^[a-f0-9]{64}$'
   or jsonb_typeof(p_payload) is distinct from 'object' then raise exception 'invalid request'; end if;
 v_date:=nullif(p_payload->>'tour_date','')::date;
 v_adults:=coalesce((p_payload->>'adults')::int,0);
 v_children:=coalesce((p_payload->>'children')::int,0);
 if length(coalesce(p_payload->>'full_name','')) not between 2 and 160
  or length(coalesce(p_payload->>'whatsapp','')) not between 6 and 80
  or length(coalesce(p_payload->>'source_page','')) not between 2 and 250
  or left(coalesce(p_payload->>'source_page',''),1)<>'/'
  or length(coalesce(p_payload->>'product_code','')) not between 2 and 100
  or length(coalesce(p_payload->>'product_name','')) not between 2 and 160
  or length(coalesce(p_payload->>'details',''))>2000
  or v_adults<0 or v_children<0 or v_adults+v_children not between 1 and 40
  or (v_date is not null and (v_date<(now() at time zone 'Asia/Ho_Chi_Minh')::date or v_date>(now() at time zone 'Asia/Ho_Chi_Minh')::date+interval '2 years'))
 then raise exception 'invalid inquiry'; end if;
 -- Attribution is optional and never rejects an inquiry: wrong types become NULL.
 v_attr:=case when jsonb_typeof(p_payload->'attribution')='object' then p_payload->'attribution' else '{}'::jsonb end;
 perform pg_advisory_xact_lock(hashtext('gvs_public_inquiries_quota'));
 -- Same request id from the same phone = a resend: return the stored code. Checked before the
 -- quota so a guest who retries is not blocked, and nothing is written.
 v_req:=case when lower(coalesce(p_payload->>'request_id','')) ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
   then (p_payload->>'request_id')::uuid end;
 if v_req is not null then
  select inquiry_code into v_code from public.gvs_public_inquiries
   where request_id=v_req
    and regexp_replace(whatsapp,'[^0-9]','','g')=regexp_replace(p_payload->>'whatsapp','[^0-9]','','g');
  if v_code is not null then
   return jsonb_build_object('ok',true,'inquiry_code',v_code,'status','pending');
  end if;
  -- Id already used by another contact: store the request without it rather than refuse.
  if exists(select 1 from public.gvs_public_inquiries where request_id=v_req) then v_req:=null; end if;
 end if;
 if (select count(*) from public.gvs_public_inquiry_limits where created_at>now()-interval '1 hour')>=100
  or (select count(*) from public.gvs_public_inquiry_limits where ip_hash=p_ip_hash and created_at>now()-interval '1 hour')>=4
  or (select count(*) from public.gvs_public_inquiry_limits where phone_hash=p_phone_hash and created_at>now()-interval '1 day')>=5
 then raise exception 'request limit reached'; end if;
 v_code:='GVS-WEB-'||to_char(now() at time zone 'Asia/Ho_Chi_Minh','YYYYMMDD')||'-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,5));
 insert into public.gvs_public_inquiry_limits(ip_hash,phone_hash) values(p_ip_hash,p_phone_hash);
 insert into public.gvs_public_inquiries(inquiry_code,source_page,product_code,product_name,full_name,whatsapp,email,tour_date,adults,children,language,hotel,details,
   utm_source,utm_medium,utm_campaign,utm_content,utm_term,landing_path,ref_code,visitor_id,session_id,request_id)
 values(v_code,left(p_payload->>'source_page',250),left(p_payload->>'product_code',100),
 left(p_payload->>'product_name',160),left(p_payload->>'full_name',160),
 left(p_payload->>'whatsapp',80),nullif(left(coalesce(p_payload->>'email',''),160),''),
 v_date,v_adults,v_children,left(coalesce(p_payload->>'language','en'),30),
 nullif(left(coalesce(p_payload->>'hotel',''),200),''),
 nullif(left(coalesce(p_payload->>'details',''),2000),''),
 nullif(lower(left(btrim(coalesce(v_attr->>'utm_source','')),200)),''),
 nullif(left(btrim(coalesce(v_attr->>'utm_medium','')),200),''),
 nullif(left(btrim(coalesce(v_attr->>'utm_campaign','')),200),''),
 nullif(left(btrim(coalesce(v_attr->>'utm_content','')),200),''),
 nullif(left(btrim(coalesce(v_attr->>'utm_term','')),200),''),
 case when left(coalesce(v_attr->>'landing_path',''),1)='/' then left(v_attr->>'landing_path',500) end,
 case when upper(coalesce(v_attr->>'ref_code','')) ~ '^[A-Z0-9_-]{2,80}$' then upper(v_attr->>'ref_code') end,
 nullif(left(btrim(coalesce(v_attr->>'visitor_id','')),120),''),
 nullif(left(btrim(coalesce(v_attr->>'session_id','')),120),''),v_req)
 returning id into v_id;
 return jsonb_build_object('ok',true,'inquiry_code',v_code,'status','pending');
end;
$function$;

CREATE OR REPLACE FUNCTION public.submit_phu_quoc_pilot_intake(p_ip_hash text, p_phone_hash text, p_payload jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  result jsonb;
  v_req uuid;
  v_code text;
begin
  if auth.role() is distinct from 'service_role' then
    raise exception 'not authorized';
  end if;
  if p_ip_hash !~ '^[a-f0-9]{64}$' or p_phone_hash !~ '^[a-f0-9]{64}$' then
    raise exception 'invalid request fingerprint';
  end if;
  if jsonb_typeof(p_payload) <> 'object' then
    raise exception 'invalid booking payload';
  end if;
  perform pg_advisory_xact_lock(hashtext('gvs_booking_pilot_global'));
  -- Resend of a stored request: return its code, write nothing, use no quota.
  v_req:=case when lower(coalesce(p_payload->>'p_request_id','')) ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    then (p_payload->>'p_request_id')::uuid end;
  if v_req is not null then
    select l.booking_code into v_code from public.booking_intake_pilot_rate_limits l
      where l.request_id=v_req and l.phone_hash=p_phone_hash and l.booking_code is not null;
    if v_code is not null then
      return jsonb_build_object('booking_code',v_code,'status','pending');
    end if;
    if exists(select 1 from public.booking_intake_pilot_rate_limits where request_id=v_req) then v_req:=null; end if;
  end if;
  if (select count(*) from public.booking_intake_pilot_rate_limits where created_at>now()-interval '1 hour') >= 40 then
    raise exception 'public intake temporarily limited';
  end if;
  if (select count(*) from public.booking_intake_pilot_rate_limits where ip_hash=p_ip_hash and created_at>now()-interval '1 hour') >= 3 then
    raise exception 'too many recent requests';
  end if;
  if (select count(*) from public.booking_intake_pilot_rate_limits where phone_hash=p_phone_hash and created_at>now()-interval '24 hours') >= 5 then
    raise exception 'too many recent requests for this contact';
  end if;
  if coalesce(length(p_payload->>'p_guest_name'),0) not between 2 and 160
    or coalesce(length(p_payload->>'p_phone'),0) not between 6 and 80
    or coalesce(p_payload->>'p_region','') <> 'Phu Quoc'
    or coalesce(p_payload->>'p_sales_code','') <> 'GVS-EN-DAVID-00'
    or coalesce(p_payload->>'p_booking_code','') !~ '^GVS-PQ-[0-9]{8}-[A-Z0-9]{5}$'
    or coalesce((p_payload->>'p_adults')::int,0) + coalesce((p_payload->>'p_children')::int,0) + coalesce((p_payload->>'p_infants')::int,0) not between 1 and 40
    or coalesce((p_payload->>'p_gross_revenue_vnd')::bigint,0) not between 100000 and 100000000
    or coalesce((p_payload->>'p_deposit_vnd')::bigint,-1)<>0
    or coalesce((p_payload->>'p_discount_vnd')::bigint,-1)<>0 then
      raise exception 'invalid public intake request';
  end if;
  if (p_payload->>'p_tour_date')::date < (now() at time zone 'Asia/Ho_Chi_Minh')::date or (p_payload->>'p_tour_date')::date > (now() at time zone 'Asia/Ho_Chi_Minh')::date+interval '2 years' then
    raise exception 'invalid tour date';
  end if;
  insert into public.booking_intake_pilot_rate_limits(ip_hash,phone_hash,request_id,booking_code)
    values(p_ip_hash,p_phone_hash,v_req,p_payload->>'p_booking_code');
  result:=public.staff_submit_booking_request(
    p_payload->>'p_sales_code',p_payload->>'p_booking_code',
    p_payload->>'p_guest_name',p_payload->>'p_phone',(p_payload->>'p_tour_date')::date,
    p_payload->>'p_pickup_time',p_payload->>'p_hotel',p_payload->>'p_region',
    p_payload->>'p_tour_slug',p_payload->>'p_tour_name',
    p_payload->>'p_variant_id',p_payload->>'p_variant_name',p_payload->>'p_language',
    (p_payload->>'p_adults')::int,(p_payload->>'p_children')::int,
    (p_payload->>'p_infants')::int,(p_payload->>'p_gross_revenue_vnd')::bigint,
    (p_payload->>'p_discount_vnd')::bigint,(p_payload->>'p_deposit_vnd')::bigint,
    left(coalesce(p_payload->>'p_notes',''),3000)
  );
  return result;
end;
$function$
;
