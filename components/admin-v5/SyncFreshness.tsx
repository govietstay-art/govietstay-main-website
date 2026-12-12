"use client";
import { useEffect, useState } from "react";
import { freshness, MAX_LAG_DAYS } from "@/lib/search-intel/freshness";

const LABEL = { fresh: "Dữ liệu mới", stale: "Dữ liệu cũ — cần đồng bộ", failed: "Lần đồng bộ gần nhất lỗi", running: "Đang đồng bộ", never: "Chưa từng đồng bộ" } as const;
const COLOR = { fresh: "#178049", stale: "#85601f", failed: "#b3261e", running: "#16699a", never: "#666" } as const;

type Props = { supabase: any; engine: "google" | "yandex"; refreshKey?: unknown };

/** Read-only freshness line for the existing SEO cards: newest data date, last run, status. */
export default function SyncFreshness({ supabase, engine, refreshKey }: Props) {
  const [state, setState] = useState<{ newest: string | null; run: any; error?: string } | null>(null);
  useEffect(() => {
    let alive = true;
    (async () => {
      const dailyTable = engine === "google" ? "search_console_daily" : "yandex_webmaster_daily";
      const runTable = engine === "google" ? "search_console_sync_runs" : "yandex_sync_runs";
      const [d, r] = await Promise.all([
        supabase.from(dailyTable).select("date").order("date", { ascending: false }).limit(1).maybeSingle(),
        supabase.from(runTable).select("status,started_at,completed_at,error_message").order("started_at", { ascending: false }).limit(1).maybeSingle(),
      ]);
      if (!alive) return;
      if (d.error || r.error) setState({ newest: null, run: null, error: String((d.error || r.error).message) });
      else setState({ newest: d.data?.date ?? null, run: r.data ?? null });
    })().catch(() => alive && setState({ newest: null, run: null, error: "Không đọc được trạng thái đồng bộ." }));
    return () => { alive = false; };
  }, [supabase, engine, refreshKey]);

  if (!state) return <div className="gva-mini">Đang kiểm tra độ mới của dữ liệu…</div>;
  if (state.error) return <div className="gva-mini">{state.error}</div>;
  const { level, lagDays } = freshness(engine, state.newest, state.run);
  const when = state.run?.completed_at || state.run?.started_at;
  return <div className="gva-mini" data-testid={`sync-freshness-${engine}`} style={{ margin: "6px 0" }}>
    <b style={{ color: COLOR[level] }}>● {LABEL[level]}</b>
    {" · "}Dữ liệu đến ngày: <b>{state.newest ?? "—"}</b>{lagDays !== null ? ` (trễ ${lagDays} ngày, ngưỡng ${MAX_LAG_DAYS[engine]})` : ""}
    {" · "}Đồng bộ lần cuối: {when ? new Date(when).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }) : "—"}
    {state.run?.status === "failed" && state.run.error_message ? ` · Lỗi: ${String(state.run.error_message).slice(0, 140)}` : ""}
  </div>;
}
