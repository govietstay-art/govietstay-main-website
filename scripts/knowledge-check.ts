// Lists Knowledge Center facts that are past their review date.
//   npx tsx scripts/knowledge-check.ts            -> report, exit 0
//   npx tsx scripts/knowledge-check.ts --strict   -> exit 1 when something is overdue
import { FACTS, factDueDate, overdueFacts } from "../lib/russia/knowledge";

const today = new Date().toISOString().slice(0, 10);
const over = overdueFacts(today);
console.log(`Knowledge facts: ${FACTS.length}, overdue on ${today}: ${over.length}`);
for (const f of [...FACTS].sort((a, b) => factDueDate(a).localeCompare(factDueDate(b)))) {
  const due = factDueDate(f);
  console.log(`${due < today ? "OVERDUE" : "ok     "}  due ${due}  ${f.id}  (verified ${f.verifiedAt}, every ${f.reviewDays}d)  used on: ${f.usedOn.join(", ")}`);
}
if (over.length && process.argv.includes("--strict")) process.exit(1);
