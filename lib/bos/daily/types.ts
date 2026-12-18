/** Daily work-surface contract (from Grok Bot handoff, Issue #18 comment 7831552835). Static data only; GitHub #18 is the manual dispatch path. */
export type BosMarket = "RU-PQ" | "EN-CRUISE" | "TW-CAR" | "KR-LOCAL";
export type BosAi = "Grok Bot" | "Gemini" | "Grok Web" | "Claude" | "ChatGPT";
export type BosDailyTask = {
  taskId: string; date: string; briefId: string; market: BosMarket; assignedTo: BosAi;
  kind: "research" | "marketing_draft" | "opportunity_review" | "admin_handoff" | "knowledge_return";
  status: "queued" | "in_progress" | "ready-for-human-review" | "approved" | "done" | "blocked";
  dispatch: "MANUAL_GITHUB_18"; nextAction: string; due?: string;
};
export type BosOpportunityItem = {
  id: string; briefId: string; sourceUrl: string; sourcePlatform: string; postedAt: string; verifiedAt: string;
  author: "public_author_redacted"; intentSummary: string; language: "ru" | "en" | "zh-TW" | "ko";
  gate: {destinationMatch: boolean; languageMatch: boolean; concreteIntent: boolean; notWeatherOnly: boolean; notSpam: boolean};
  replyDraft: string; replyGlossVi: string; status: "ready-for-human-review" | "approved-by-human" | "closed";
  outreach_sent: false; consent: "pending_inbound_opt_in"; isLead: false; adminHandoffIfInbound: string;
};
export type BosBrief = {id: string; market: BosMarket; draftMarket: "RU/CIS" | "EN" | "Taiwan / 中文" | "Korea / 한국어"; channel: string; name: string; url: string; cta: string; ctaLabel: string; title: string; body: string; viGloss: string; handoff: string; note?: string};
