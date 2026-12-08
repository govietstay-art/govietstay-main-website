"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://vscffgnxaexestnayvae.supabase.co";
const SUPABASE_KEY = "sb_publishable_BI1rIhiGB5cEUyJbnKGI5w_kCMI--oV";

/**
 * One shared browser client for every /admin screen.
 *
 * Each extra createClient() call starts its own auth timer on the same
 * localStorage session. Refresh tokens rotate, so several clients refreshing
 * at once can revoke each other and leave the page sending requests with only
 * the publishable key (anon). RLS then rejects writes with
 * "new row violates row-level security policy".
 */
const globalForAdmin = globalThis as unknown as { __gvsAdminSupabase?: SupabaseClient };

export const adminSupabase: SupabaseClient =
  globalForAdmin.__gvsAdminSupabase ??
  (globalForAdmin.__gvsAdminSupabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
  }));

export const SESSION_EXPIRED_MESSAGE =
  "Phiên đăng nhập đã hết hạn. Anh/chị bấm Đăng xuất rồi đăng nhập lại, sau đó thử lại (dữ liệu chưa được lưu).";

/** Make sure a write goes out with a live user token, refreshing it if it is about to expire. */
export async function ensureAdminSession(): Promise<void> {
  const { data } = await adminSupabase.auth.getSession();
  let session = data.session;
  const expiresAt = (session?.expires_at || 0) * 1000;
  if (!session || expiresAt - Date.now() < 60_000) {
    const { data: refreshed, error } = await adminSupabase.auth.refreshSession();
    if (error || !refreshed.session) throw new Error(SESSION_EXPIRED_MESSAGE);
    session = refreshed.session;
  }
  if (!session?.access_token) throw new Error(SESSION_EXPIRED_MESSAGE);
}

/** Turn an RLS rejection into a message the team can act on. */
export function friendlyAdminError(error: any): string {
  const message = String(error?.message || error || "");
  if (/row-level security|JWT expired|invalid JWT/i.test(message)) {
    return SESSION_EXPIRED_MESSAGE + " (Nếu vẫn lỗi sau khi đăng nhập lại: tài khoản này chưa có quyền ghi dữ liệu.)";
  }
  return message;
}
