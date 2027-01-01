"use client";
// Supabase client for the Stay Alliance TEST project only (govietstay-wa-staging).
// The publishable key is meant for browsers; every table is protected by RLS and
// all writes go through checked functions (see supabase/stay-staging).
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const STAY_STAGING_URL = "https://chzwudzcocljcadlayus.supabase.co";
const STAY_STAGING_KEY = "sb_publishable_oBDRGrrM7OTDgiKZwwEAeg_jl5mjAN2";

let client: SupabaseClient | null = null;
/** Tests only: swap in a fake client. */
export function __setStagingClientForTest(c: unknown) { client = c as SupabaseClient; }
export function stagingClient(): SupabaseClient {
  const host = new URL(STAY_STAGING_URL).hostname;
  // Hard stop: this portal preview must never talk to the live database.
  if (!host.startsWith("chzwudzcocljcadlayus.")) throw new Error("Sai kho dữ liệu: chỉ được dùng kho thử.");
  if (client) return client;
  {
    client = createClient(STAY_STAGING_URL, STAY_STAGING_KEY, {
      auth: { flowType: "implicit", storageKey: "gvs-stay-staging-auth", persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    });
  }
  return client;
}

// Which store the preview uses: "sim" (browser only, simulated inbox) or "staging" (test database, real email link).
const K_MODE = "gvs-stay-backend";
export type Backend = "sim" | "staging";
export function getBackend(): Backend { try { return localStorage.getItem(K_MODE) === "staging" ? "staging" : "sim"; } catch { return "sim"; } }
export function setBackend(b: Backend) { localStorage.setItem(K_MODE, b); window.dispatchEvent(new StorageEvent("storage", { key: K_MODE })); }
