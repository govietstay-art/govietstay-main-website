# Intelligence Dashboard V1 — GEO, AEO, AIO
Owner-only Admin navigation; client-only pilot import and calculations. No new HTTP API, secrets, production schema, automatic provider calls, or booking changes. UI gating is not a security boundary for future server data; server authorization is mandatory before any backend is connected.
## AI pilot input
Import a private JSON file with {version:"1.0",options:{provider,model,market,language,destination,surface,searchMode,samplingProtocol,runId,replicates},submissions:[...]} using the reviewed submission contract in collect.mjs. Generate the plan first with makeManualPlan. Each imported file contains exactly one destination and one language/provider/model/market/surface/protocol. Missing observations remain unexecuted; score is an editorial sample, not market share or traffic. Only one cohort is loaded at a time. Data is held in component memory until the tab closes or reloads.
## Independent AEO review
Input {version:"1.0",reviews:[{promptId,promptVersion,language,status,reviewer,reviewedAt,pageUrl,reason}]}.
- covered: the accessible owned page directly answers the question in the correct language, with accurate current facts, useful specifics, and reliable evidence where needed. Check mobile usability and crawlability; do not pass merely for keyword matching.
- partial: answer incomplete, outdated, weakly supported, indirect, or poor language match. Record the gap and page URL.
- missing: no suitable page found after review; pageUrl must be null.
- unreviewed: no record; do not count as missing. Review all available variants in the selected destination/language before displaying verified coverage. Show reviewed, covered, partial, missing and unreviewed separately.
Use review date and pseudonymous reviewer ID. Verify URL manually; shape validation does not prove crawlability or content quality. Use no personal information in the reason field. Report registry coverage, not measured query demand. Do not equate AEO coverage with AI recommendation/citation rate. Translation review is pending for localized variants.
## Acceptance
Run node --test scripts/intelligence/*.test.mjs, TypeScript/Next build, browser smoke test on staging, Owner/non-Owner visibility, mobile layout, empty state, valid/invalid imports, no booking/payment regressions. Full CI/build and browser verification pending at commit. No live observations or AEO audits included.
Next: reviewed pilot data, server-side authenticated storage, official Google source imports, persistent trends and conversion attribution. No claim of automated data or live production deployment.
