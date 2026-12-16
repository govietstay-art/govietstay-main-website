export type Overview = {
  total: number; pending: number; approved: number; other: number;
  latestImport: string | null; asOf: string;
  source: "staging-fixture" | "knowledge-store";
};
type Dependencies = {
  authenticate: (token: string) => Promise<boolean>;
  isOwner: (token: string) => Promise<boolean>;
  readOverview: (token: string) => Promise<Overview | null>;
  expectedSource: Overview["source"];
};
const headers = {"Cache-Control":"private, no-store, max-age=0","X-Robots-Tag":"noindex, nofollow","Referrer-Policy":"no-referrer"};
export function unavailable() { return Response.json({error:"unavailable"},{status:503,headers}); }
function failure(status: 401 | 403) { return Response.json({error:"access_denied"},{status,headers}); }
export async function handleOverview(request: Request, deps: Dependencies): Promise<Response> {
  const token = request.headers.get("authorization")?.match(/^Bearer ([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/i)?.[1];
  if (!token || token.length > 8192) return failure(401);
  try {
    if (!await deps.authenticate(token)) return failure(401);
    if (!await deps.isOwner(token)) return failure(403);
    const data = await deps.readOverview(token);
    if (!data || data.source !== deps.expectedSource) return unavailable();
    const {total,pending,approved,other,latestImport,asOf,source} = data;
    if (![total,pending,approved,other].every(n => Number.isSafeInteger(n) && n >= 0) ||
        pending + approved + other !== total ||
        typeof asOf !== "string" || !Number.isFinite(Date.parse(asOf)) ||
        (latestImport !== null && (typeof latestImport !== "string" || !Number.isFinite(Date.parse(latestImport)) || Date.parse(latestImport)>Date.parse(asOf))) ||
        (total === 0 && latestImport !== null)) return unavailable();
    // Explicit output allowlist: never serialize the upstream object verbatim.
    return Response.json({total,pending,approved,other,latestImport,asOf,source},{headers});
  } catch { return unavailable(); }
}
