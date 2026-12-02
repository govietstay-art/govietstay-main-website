/** Allocation of a fixed customer quote against its original VND ledger amounts.
 * All final USD allocations are in integer cents. Rounding is cumulative so
 * deposit + balance equals the original total, even with rounded VND deposits.
 */
export type LockedUsdQuote = {
  quoted_total_usd: number;
  quoted_deposit_usd: number;
  quote_total_vnd: number;
  quote_deposit_vnd: number;
  quote_vnd_per_usd: number;
  quote_locked_at: string;
};
export function makeLockedUsdQuote(totalUsd: number, depositUsd: number, totalVnd: number, depositVnd: number): LockedUsdQuote {
  const cents = Math.round(totalUsd * 100), depositCents = Math.round(depositUsd * 100);
  if (!Number.isSafeInteger(cents) || !Number.isSafeInteger(depositCents) || cents <= 0 || depositCents < 0 || depositCents > cents ||
      Math.abs(totalUsd * 100 - cents) > 1e-6 || Math.abs(depositUsd * 100 - depositCents) > 1e-6 ||
      !Number.isSafeInteger(totalVnd) || !Number.isSafeInteger(depositVnd) || totalVnd <= 0 || depositVnd < 0 || depositVnd > totalVnd ||
      (depositVnd === 0) !== (depositCents === 0) || (depositVnd === totalVnd) !== (depositCents === cents)) throw Error("Invalid USD quote or VND ledger amounts");
  return {quoted_total_usd:cents/100,quoted_deposit_usd:depositCents/100,quote_total_vnd:totalVnd,quote_deposit_vnd:depositVnd,quote_vnd_per_usd:Math.round(totalVnd/(cents/100)*1e8)/1e8,quote_locked_at:new Date().toISOString()};
}
export function usdCentsAt(q: LockedUsdQuote, vnd: number) {
  const x=Math.max(0,Math.min(q.quote_total_vnd,vnd));
  const total=Math.round(q.quoted_total_usd*100), dep=Math.round(q.quoted_deposit_usd*100);
  if(x===q.quote_total_vnd)return total;
  if(x===0)return 0;
  return x<=q.quote_deposit_vnd && q.quote_deposit_vnd>0
    ? Math.round(dep*x/q.quote_deposit_vnd)
    : dep+Math.round((total-dep)*(x-q.quote_deposit_vnd)/(q.quote_total_vnd-q.quote_deposit_vnd));
}
export function lockedPaymentUsd(q: LockedUsdQuote, receivedVnd: number, requestVnd: number) {
  return (usdCentsAt(q,receivedVnd+requestVnd)-usdCentsAt(q,receivedVnd))/100;
}
