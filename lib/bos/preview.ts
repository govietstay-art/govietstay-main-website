/** Preview gate for the BOS workspace. Same isolated staging Owner identity as the Revenue preview; no production client. */
export const BOS_BRANCH = "claude/project-thread-v0px9g";
export const STAGING_URL = "https://chzwudzcocljcadlayus.supabase.co";
export const isBosBranch = (env: {VERCEL_ENV?: string; VERCEL_GIT_COMMIT_REF?: string}) =>
  env.VERCEL_ENV === "preview" && env.VERCEL_GIT_COMMIT_REF === BOS_BRANCH;
export function stagingConfig(env: {GVS_CI_STAGING_URL?: string; GVS_CI_STAGING_PUBLISHABLE_KEY?: string}) {
  const key = env.GVS_CI_STAGING_PUBLISHABLE_KEY;
  return env.GVS_CI_STAGING_URL === STAGING_URL && key && /^sb_publishable_[A-Za-z0-9_-]+$/.test(key) ? {url: STAGING_URL, publishableKey: key} : null;
}
