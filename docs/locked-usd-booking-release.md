# Locked USD booking — release checklist

- VND remains the booking ledger and P&L currency; do not revalue old bookings at daily reference rates.
- Booking form accepts USD total, USD deposit and agreed VND/USD rate. It calculates VND ledger fields and saves the quote snapshot alongside them. Existing VND bookings remain unchanged.
- Existing VND booking can be locked by owner/admin only after cancelling active links and checking outstanding checkout attempts; existing receipts require finance review. Do not alter actual guest booking without explicit confirmation of the original amount.
- Backend patch generator uses reviewed exported copies of both production Edge Functions. Source anchors must match exactly. Include lockedUsdQuote.ts in both function bundles. Preserve existing auth and configuration.
- New payment link stores immutable quoted USD request. PayPal start and verification use that amount; old VND links keep existing conversion behavior. All received VND values and P&L views stay unchanged.
- USD on VND-only bookings remains an estimate; actual checkout may differ. Bank conversion, card fees and FX settlement gain/loss are separate from the agreed quote. Current P&L is a VND management report, not a new statutory accounting treatment.

## Deployment gate (not done)

1. Back up schema and functions. Use a separate staging environment. Generate/apply reviewed additive migration from docs/locked-usd-booking-schema-review.sql. Verify RLS, existing finance views and data access. Do not backfill old quotes automatically.
2. Generate Edge Function candidate files with scripts/prepare-locked-usd-edge.mjs from the current exports, typecheck and test in staging.
3. Run node --experimental-strip-types scripts/check-locked-usd-quote.mjs and full Next build, then end-to-end tests in a PayPal sandbox: USD deposit/full/balance, VND booking, existing link, cancellation, partial receipt, stale quote, duplicate capture, concurrent create/lock, amount mismatch, and fees/settlement reconciliation. Resolve pending-checkout and concurrent-lock race before go-live. Review operations that edit total/deposit/discount after quote lock; require a controlled requote workflow.
4. Deploy migration, then verified backend, then frontend, with a rollback plan. Never silently change active customer payment amounts.
