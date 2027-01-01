// Stay Alliance 2027 · P0 prototype data contract.
// Synthetic data only. The preview stores everything in the browser; the same
// shapes are meant to map onto Supabase tables later (see docs/stay-alliance).

export type PropertyType = "hotel" | "resort" | "villa" | "homestay" | "condotel";
export type SubmissionStatus = "draft" | "submitted" | "returned" | "approved" | "rejected";
export type Authority = "" | "owner" | "manager" | "agent";
export type Pool = "" | "private" | "shared" | "none";

export type Actor =
  | { kind: "partner"; tenantId: string; userId: string }
  | { kind: "admin"; userId: string }
  | { kind: "anon" };

export interface Listing {
  type: PropertyType | "";
  name: string;
  city: string;
  address: string;
  mapsUrl: string;
  contactName: string;
  contactPhone: string;
  authority: Authority;
  authorityConfirmed: boolean;
  description: string;
  pool: Pool;
  bathrooms: string;
  houseRules: string;
  cleaningFeeVnd: string;
  extraGuestFeeVnd: string;
  vatIncluded: boolean;
  cancellation: string;
  photoRightsConfirmed: boolean;
}

/** A sellable unit: a whole villa/house or one room type of a hotel. */
export interface Unit {
  id: string;
  kind: "whole" | "room";
  name: string;
  quantity: number;
  bedrooms: string;
  beds: string;
  maxAdults: string;
  maxChildren: string;
  areaSqm: string;
}

export interface RatePeriod {
  id: string;
  unitId: string;
  from: string; // ISO date, ICT
  to: string; // ISO date, inclusive
  weekdayVnd: string;
  weekendVnd: string;
  minNights: string;
  note: string;
}

export interface DateRange {
  id: string;
  unitId: string;
  from: string;
  to: string;
  kind: "open" | "blocked";
  note: string;
}

export interface Photo {
  id: string;
  unitId: string | null; // null = whole property
  dataUrl: string;
  mime: string;
  bytes: number;
  width: number;
  height: number;
  caption: string;
}

export interface SubmissionData {
  listing: Listing;
  units: Unit[];
  photos: Photo[];
  rates: RatePeriod[];
  ranges: DateRange[];
}

export interface HistoryEvent {
  at: string;
  by: string;
  action: "created" | "submitted" | "returned" | "approved" | "rejected" | "revision";
  note?: string;
}

export interface ApprovedSnapshot {
  version: number;
  at: string;
  by: string;
  data: SubmissionData;
}

export interface Submission extends SubmissionData {
  id: string;
  tenantId: string;
  createdBy: string;
  status: SubmissionStatus;
  revision: number; // increments on every save
  returned: Record<string, string>; // review key -> note from GoVietStay
  reviewNote: string;
  history: HistoryEvent[];
  approved: ApprovedSnapshot | null;
  createdAt: string;
  updatedAt: string;
  submittedAt: string | null;
}
