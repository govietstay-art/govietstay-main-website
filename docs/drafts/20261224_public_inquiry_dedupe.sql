-- DRAFT, NOT APPLIED. Needs David's decision before it touches the live database.
-- Purpose: when the same guest sends the same tour request again within 30 minutes (slow network,
-- reload, double send from another tab), return the first request code instead of inserting a new
-- row. A second row would also create a second lead and a second team alert (insert triggers
-- gvs_public_inquiries_create_lead and gvs_public_inquiries_new_alert).
-- "Same request" = same product_code, tour_date, adults, children and WhatsApp digits, still pending.
-- Everything else is the live gvs_submit_public_inquiry as read on 24/12/2026 (read-only).
-- Tested on a private local Postgres 16 with synthetic rows: tests/en-tour-request/dedupe.sql.test.sh

create index if not exists gvs_public_inquiries_dedupe_idx
  on public.gvs_public_inquiries (product_code, tour_date, created_at desc)
  where status = 'pending';

CREATE OR REPLACE FUNCTION public.gvs_submit_public_inquiry(p_ip_hash text, p_phone_hash text, p_payload jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
declare v_id uuid;v_code text;v_date date;v_adults int;v_children int;v_attr jsonb;v_dup text;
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
  or (v_date is not null and (v_date<current_date or v_date>current_date+interval '2 years'))
 then raise exception 'invalid inquiry'; end if;
 v_attr:=case when jsonb_typeof(p_payload->'attribution')='object' then p_payload->'attribution' else '{}'::jsonb end;
 perform pg_advisory_xact_lock(hashtext('gvs_public_inquiries_quota'));
 -- NEW: same request again within 30 minutes -> first code, no new row, no new lead, no new alert.
 select i.inquiry_code into v_dup from public.gvs_public_inquiries i
  where i.status='pending' and i.created_at>now()-interval '30 minutes'
    and i.product_code=left(p_payload->>'product_code',100)
    and i.tour_date is not distinct from v_date
    and i.adults=v_adults and i.children=v_children
    and regexp_replace(i.whatsapp,'[^0-9]','','g')=regexp_replace(coalesce(p_payload->>'whatsapp',''),'[^0-9]','','g')
  order by i.created_at desc limit 1;
 if v_dup is not null then return jsonb_build_object('ok',true,'inquiry_code',v_dup,'status','pending','duplicate',true); end if;
 if (select count(*) from public.gvs_public_inquiry_limits where created_at>now()-interval '1 hour')>=100
  or (select count(*) from public.gvs_public_inquiry_limits where ip_hash=p_ip_hash and created_at>now()-interval '1 hour')>=4
  or (select count(*) from public.gvs_public_inquiry_limits where phone_hash=p_phone_hash and created_at>now()-interval '1 day')>=5
 then raise exception 'request limit reached'; end if;
 v_code:='GVS-WEB-'||to_char(now(),'YYYYMMDD')||'-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,5));
 insert into public.gvs_public_inquiry_limits(ip_hash,phone_hash) values(p_ip_hash,p_phone_hash);
 insert into public.gvs_public_inquiries(inquiry_code,source_page,product_code,product_name,full_name,whatsapp,email,tour_date,adults,children,language,hotel,details,
   utm_source,utm_medium,utm_campaign,utm_content,utm_term,landing_path,ref_code,visitor_id,session_id)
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
 nullif(left(btrim(coalesce(v_attr->>'session_id','')),120),''))
 returning id into v_id;
 return jsonb_build_object('ok',true,'inquiry_code',v_code,'status','pending');
end;
$function$;
