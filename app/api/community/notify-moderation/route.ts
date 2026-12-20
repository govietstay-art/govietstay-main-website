import { NextRequest, NextResponse } from "next/server";
import { handleModerationNotify } from "../../../../lib/community/moderation-notify";

// Called by the Community composer after a pending post/comment is committed.
// Requires the member's Supabase access token. Never blocks or changes the submission.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const result = await handleModerationNotify(
      { authorization: req.headers.get("authorization"), rawBody },
      {
        supabaseUrl: process.env.NEXT_PUBLIC_GVS_COMMUNITY_SUPABASE_URL || "",
        supabaseKey: process.env.NEXT_PUBLIC_GVS_COMMUNITY_SUPABASE_KEY || "",
        botToken: process.env.TELEGRAM_BOT_TOKEN,
        adminChatId: process.env.GVS_AI_PILOT_TELEGRAM_ID,
      },
    );
    return NextResponse.json(result.body, { status: result.status, headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 200, headers: { "Cache-Control": "no-store" } });
  }
}
