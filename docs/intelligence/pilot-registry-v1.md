# Pilot prompt registry v1.0
100 independent English roots: 50 Long Thanh, 50 Phu Quoc. Localized subset: 25 each Vietnamese, Russian and Italian, 11 each Traditional and Simplified Chinese. 197 total language variants, not 197 independent topics. All are editorial hypotheses, not measured search demand. Native-language review pending; absent translations are explicitly missing. Long Thanh questions are prospective when needed; verify live airport status from authoritative sources at test time.

## Run locally
```sh
node --test scripts/intelligence/score.test.mjs scripts/intelligence/registry.test.mjs
```
```js
import {loadRegistry,makeManualPlan} from "./scripts/intelligence/registry.mjs";
const rows=loadRegistry();
const plan=makeManualPlan(rows,{
  provider:"ACTUAL_PROVIDER",model:"ACTUAL_MODEL",market:"RU",language:"ru",
  destination:"phu-quoc",surface:"ui",searchMode:"ACTUAL_MODE",
  samplingProtocol:"pilot-v1",runId:"UNIQUE_RUN_ID",replicates:1
});
```
Replace placeholders before executing observations. Use a fresh session for each blind prompt, consistent settings, and do not mention GoVietStay. Record actual time and provider/model/surface/search mode, answer evidence, reviewer, verified citation URLs and criterion decisions. Leave failed or unexecuted observations unscored. Do not use customer personal information. Separate UI/API and markets; compare exact matched prompt sets and replicates. Native-language validation is required before publishing cross-language results. A manual plan is not a live AI result. No API calls or charges are triggered by this registry.

Next: review localized prompts, create a real pilot baseline, validate observation ingestion and isolated storage, then expose authenticated read-only dashboard. No live data or production changes are included here.
