# GoVietStay Intelligence Standard 2027 — v1.0
Approved direction: 2026-12-02. This standard is proposed for adoption through code review; no production deployment is implied.

## Principles
Customer First • Smart Journey • Premium Design • Mobile First • SEO • Local SEO • GEO • AEO • AIO • Conversion • Revenue/P&L • Automation • Data Ownership • Continuous Improvement.
Learn from external products, including Semrush, without copying proprietary datasets or depending on paid dashboards. Use first-party data, documented APIs, owned code and portable schemas. Never manufacture reviews, claims, citations, traffic, or ranking guarantees.

## Release gates (every website)
- Customer: real service availability and coverage, clear inclusions/exclusions, pricing conditions, cancellation/deposit rules, accurate local logistics; verified contact/support path.
- Mobile: test narrow screens, keyboard navigation, contrast, form error states, accessible controls and performance.
- Technical SEO: canonical URLs, crawlable 200 pages, correct robots/index directives, XML sitemap, internal links, no duplicate doorway pages; correct hreflang and language-specific copy.
- Local SEO: consistent real business name/contact/service area, authentic photos and reviews, no invented addresses or ineligible profiles.
- GEO/AEO: direct answers supported by first-hand knowledge or sources; distinct useful pages; author/owner, review date, citations and relevant structured data matching visible content. No special AI schema claims.
- Conversion: verify contact, WhatsApp and form events, successful lead delivery, test booking integration without production mutations. Separate click, lead, booking and realized revenue.
- AIO: publish a versioned baseline and test set, record coverage and missing data; never label a simulated/API sample as actual user traffic.
- Safety: no secrets in browser bundles/logs, no PII in prompts, consent-aware analytics, role-based access, audit trail, budget caps and rollback plan.
- Acceptance: evidence per gate (URL, date, tester, pass/fail/not applicable); unresolved critical defects block launch. SEO ranking and AI inclusion are outcomes, not guaranteed release gates.

## Intelligence modules
SEO (GSC), Local (eligible Business Profiles), GEO (brand mentions/citations), AEO (question coverage), AIO (repeatable AI tests and official AI metrics), Competitor (public answers/source comparisons), Customer (anonymized inquiry themes), Revenue (consented attribution and booking/P&L reconciliation).
Isolated admin module, read-only to booking/payment tables initially. No production database or checkout changes in foundation PR. Use provider adapters, server-side credentials, separate storage and exports; no external vendor lock-in. Implement providers only after checking their current API terms and data permissions.

## Measurement contract
- Observations: prompt ID/version, destination, language, market, provider, model, surface (API/UI/manual), search mode, UTC timestamp, status, answer reference/hash, verified citation URLs, reviewer and flags.
- Valid observation is a completed, reviewed answer. Failed/missing runs are excluded, reported separately. Keep blind non-branded prompts apart from branded prompts. Compare only matched cohorts (prompt version, provider, market, language, surface, sampling protocol); report sample size and coverage. Multiple runs per prompt should be sampled consistently.
- Sample score, not market share: mention 25%, positive actionable recommendation 25%, verified own-domain citation 20%, factual accuracy 15%, competitor-relative presence 15%. Score each criterion as reviewed true/false/null; report criterion denominators; no overall index when any criterion has zero observations. Accuracy is null when no brand claim; competitor presence is null when no comparable recommendation set; evaluate independently from actual search share. Competitor relative presence means brand included among relevant recommended providers, with at least one comparable provider considered. Version weights, do not silently change them.
- Official search metrics: preserve source, date range, dimensions and report definition. AI impressions/clicks/CTR/impression share remain separate from ordinary web search and synthetic samples. Import official exports manually if API does not expose them; never infer AI clicks from total GSC clicks.
- Attribution: capture consented landing source and anonymous session/lead ID; WhatsApp click is intent only; link lead to booking only with evidence. Use explicit unknown/ unattributed bucket, not guessed AI attribution. Revenue is realized/collected as defined by finance; P&L in VND; deduplicate booking IDs and refunds.
- Store minimal data, redact inquiry text before analysis, retention and deletion policy before ingestion. Track run costs and rate limits.

## Rollout
1. Freeze baseline methodology and prompt registry (start with Long Thanh and Phu Quoc; EN/VI/RU/IT, add zh-Hant and zh-Hans where useful).
2. Manual reviewed observations and official report imports; compare matched samples.
3. Server-side provider adapters and isolated storage, cost controls, retry and validation.
4. Admin read-only dashboard, trends, evidence links and data freshness.
5. Consent-aware lead attribution and reconciliation with existing booking/P&L.
6. Weekly review and targeted content changes, re-test same cohorts. Extend to Da Nang/Hoi An/Hue/Chan May/Tien Sa, Phu My/Phuoc An, Ha Long, Ho Tram and other approved markets.

## Definition of done
Foundation: versioned standard and deterministic scoring with tests. MVP: verified source imports, a real baseline, reproducible score/coverage, authenticated dashboard, no regression in booking/payment. Production: review security/privacy, data provenance, cost cap, test build, staging acceptance and explicit release approval.
