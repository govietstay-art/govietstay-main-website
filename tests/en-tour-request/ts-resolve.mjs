// Lets plain Node (type stripping) resolve extensionless TS imports, e.g. "./phuQuocPublishedRates".
// Usage: node --experimental-strip-types --import ./tests/en-tour-request/ts-resolve.mjs --test tests/en-tour-request/*.test.ts
// With tsx (repo default) this file is not needed.
import { register } from "node:module";
register("data:text/javascript," + encodeURIComponent(`
export async function resolve(s, c, next) {
  try { return await next(s, c); } catch (e) {
    if ((s.startsWith("./") || s.startsWith("../")) && !/\\.[cm]?[jt]sx?$/.test(s)) return next(s + ".ts", c);
    throw e;
  }
}`), import.meta.url);
