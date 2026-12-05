import { NextResponse } from "next/server";
import { publicPriceCatalog } from "../../../lib/publicPriceCatalog";
export const dynamic="force-dynamic";
export function GET(){return NextResponse.json({...publicPriceCatalog,source:"https://www.govietstay.com/ru",generatedAt:new Date().toISOString(),quoteType:"reference_only"},{headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});}
