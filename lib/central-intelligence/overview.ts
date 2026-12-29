export type ImportDay = {date:string; imported:number; currentPending:number; currentApproved:number};
export function ictDate(iso:string):string {
  return new Date(Date.parse(iso)+7*60*60*1000).toISOString().slice(0,10);
}
export type Overview = {
  total: number; pending: number; approved: number; other: number;
  latestImport: string | null; asOf: string;
  source: "staging-fixture" | "knowledge-store";
  dailyImports30d: ImportDay[];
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
    const rawDays=data.dailyImports30d;
    if(!Array.isArray(rawDays)||rawDays.length>30)return unavailable();
    const end=ictDate(asOf), start=ictDate(new Date(Date.parse(asOf)-29*86400000).toISOString());
    let prior="", sum=0, sumPending=0, sumApproved=0, sumOther=0;
    const dailyImports30d:ImportDay[]=[];
    for(const day of rawDays){
      if(!day||typeof day!=="object")return unavailable();
      const {date,imported,currentPending,currentApproved}=day;
      if(typeof date!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(date)||
         !Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date||
         date<start||date>end||date<=prior||
         ![imported,currentPending,currentApproved].every(n=>Number.isSafeInteger(n)&&n>=0)||
         imported===0||currentPending+currentApproved>imported)return unavailable();
      prior=date;sum+=imported;sumPending+=currentPending;sumApproved+=currentApproved;sumOther+=imported-currentPending-currentApproved;
      dailyImports30d.push({date,imported,currentPending,currentApproved});
    }
    if(sum>total||sumPending>pending||sumApproved>approved||sumOther>other)return unavailable();
    if(source==="knowledge-store"&&total>0&&latestImport===null)return unavailable();
    if(latestImport!==null&&ictDate(latestImport)>=start&&prior!==ictDate(latestImport))return unavailable();
    // Explicit output allowlist, including each day.
    return Response.json({total,pending,approved,other,latestImport,asOf,source,dailyImports30d},{headers});
  } catch { return unavailable(); }
}
