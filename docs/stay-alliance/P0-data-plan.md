# Stay Alliance 2027 · P0 data plan (NOT applied anywhere)

Status: plan only. The P0 preview (`/hotel-alliance/portal`, `/hotel-alliance/portal/admin`) keeps synthetic data in the
browser (IndexedDB) because Vercel previews share the production Supabase project. Nothing here has been run against
any database. A migration needs its own review, a staging project and David's approval.

## Why the old pilot stalled (PR #121, head 37858cf, code reading)
1. A new room had to be approved before photos or rates could point at it, so a partner could not finish in one sitting.
2. Every photo, room, rate and property edit was its own review request; nothing was a single grouped submission.
3. Access needed email verification plus a manual approval before the partner could type anything.
4. `canvas.toBlob("image/webp")` was trusted without checking the returned type (Safari may return PNG), against a
   WebP-only, 2 MB bucket.
5. The 24-object per-property storage quota counts rejected and orphaned uploads, with no clean-up.
6. No model for a whole villa, and no open/blocked dates.

## Model used by the preview (lib/stay-alliance/types.ts)
One `Submission` per property and tenant: `listing`, `units[]` (whole unit or room type), `photos[]`, `rates[]`
(period, weekday/weekend VND, min nights), `ranges[]` (open/blocked dates), `status`, `returned{key:note}`,
`approved{version,data}` snapshot, `history[]`. Units get their ids inside the draft, so photos and rates can reference
them before any review.

## Mapping onto the existing tables (extend, no new parallel system)
| Preview | Supabase (existing / proposed) |
|---|---|
| tenant | `hotel_partner_orgs` + `hotel_partner_members` (existing) |
| listing | `hotel_properties` (existing) + new columns: `property_type`, `whole_unit bool`, `pool`, `bathrooms`, `house_rules`, `cleaning_fee_vnd`, `extra_guest_fee_vnd`, `vat_included`, `cancellation_terms`, `authority`, `authority_confirmed_at` |
| units | `hotel_room_types` (existing) + `unit_kind ('whole','room')`, `quantity`, `bedrooms` |
| photos | `hotel_media` (existing), private bucket; allow `image/webp` **and** `image/jpeg`; object path `org/property/draft_id/uuid.ext` |
| rates | `hotel_net_rates` (existing) + `weekend_price_vnd`, `min_nights` |
| ranges | **new** `hotel_availability(id, property_id, room_id, day_from, day_to, kind ('open','blocked'), note, updated_by, updated_at)` |
| draft + review | **new** `hotel_submissions(id, org_id, property_id, status, payload jsonb, revision int, returned jsonb, review_note, submitted_at, created_by)`; `hotel_change_requests` stays for history only |
| approved snapshot | **new** `hotel_property_versions(property_id, version, data jsonb, approved_by, approved_at)`; published rows in the tables above are written from the approved payload in one transaction |
| history | `hotel_audit_events` (existing) |

Draft data lives in `hotel_submissions.payload` until approval, so a half-finished draft never touches published rows.

## Transactions (security-definer RPCs, one statement each)
- `stay_submit(submission_id)`: owner member only; validates required fields and overlaps server-side (same rules as
  `lib/stay-alliance/logic.ts`); status draft/returned → submitted; clears `returned`.
- `stay_return(submission_id, notes jsonb)`: GoVietStay admin only; keys limited to the review-key list.
- `stay_approve(submission_id, note)`: admin only; in one transaction writes properties/room types/rates/media from the
  payload, inserts `hotel_property_versions (version+1)`, sets approved, writes audit. Fails as a whole.
- `stay_reject(submission_id, note)`: admin only, note required.
- `stay_set_availability(property_id, room_id, day, kind)`: owner member, any status except rejected; no review.
  Stored as normalised non-overlapping runs (same algorithm as `setDayKind`).

## Row-level security (what must hold; to be proven on staging)
- Partner reads `hotel_submissions`, `hotel_availability`, versions and media **only** where `hotel_partner_can_access(org_id)`.
- Partner writes only through the RPCs above; no direct UPDATE/INSERT grants on review columns.
- In status `returned`, `stay_save_draft` rejects changes outside the returned keys (mirrors `applyEdit`).
- NET rates readable by admin only; partners see their own submitted figures inside their submission payload.
- Storage: insert/select only under `org_id/property_id/` of a property the member can edit/access; admin delete.
- `anon`: no access to any of these tables or objects.

## Staging test matrix (required before any real partner)
Users: partner A (editor), partner A (viewer), partner B (editor), admin, anon.
- A cannot select, insert, update or sign URLs for anything of B (by id guessing and by path guessing).
- Viewer cannot write. Partner cannot approve/return/reject or change `approved`.
- Returned: A can change only returned keys; other fields rejected server-side.
- Approve is atomic (kill the transaction midway → nothing published).
- Availability: A updates while approved; version unchanged; B cannot.
- Upload: iPhone Safari JPEG fallback, HEIC message, 12-photo cap, retry after network drop, orphan clean-up job.
- Old data: the 47 draft room types and 4 old rate requests (Nov 2026) stay untouched until their owners confirm.

## Rollback
New tables and columns are additive. Rollback = drop the new RPCs/tables on staging; production is untouched until
David approves a reviewed migration.
