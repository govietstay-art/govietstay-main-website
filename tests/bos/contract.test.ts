import test from "node:test"; import assert from "node:assert/strict";
import {validateCandidate,type KnowledgeCandidate} from "../../lib/bos/contract";
const ok:KnowledgeCandidate={dedupeId:"mkt-ru-pq-0001",domain:"marketing",lesson:"Short family-day framing drew more qualified questions",evidence:"fixture campaign",outcome:"3 of 40 inquiries qualified",sourceRef:"fixture",sourceDate:"2026-12-18",version:"1",confidence:"low",limitations:"synthetic",sensitivity:"public-safe",status:"candidate",reviewGate:"existing-#8-owner"};
test("valid candidate passes",()=>assert.deepEqual(validateCandidate(ok),[]));
test("contact info blocked in public-safe",()=>assert.ok(validateCandidate({...ok,lesson:"call +84 912 345 678"}).includes("sensitive-content")));
test("bad dedupe id rejected",()=>assert.ok(validateCandidate({...ok,dedupeId:"x"}).includes("dedupeId")));
