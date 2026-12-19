# Native Market Voice Standard (all markets)

"One Brand. One Standard. Authentic Local Voices." (owner directive, 2026-12-19). Applies to every market upgraded with Market Hub 2027.

A market page is not the Russian page with a new country name. It must read as written for that market.

## Rules

1. **Primary language stays as indexed** (e.g. `ru-KZ` for /kz). Never change language, URL or hreflang to add local flavour.
2. **Natural local register.** Write for the way people of that market speak and search (words for family, trip, resort, transfer). No machine-translated phrasing, no stacked slogans, no ad clichés.
3. **Local-language touches only when verified.** Short greetings or thanks in the local language (e.g. Kazakh *Қош келдіңіз*, *Рақмет*) only where the wording is certain and checked by a native speaker. Never full paragraphs of unchecked local text.
4. **Culture and values**: hospitality, family and older relatives, children's rhythm, rest after a long flight. Show it through concrete advice, not through compliments.
5. **Vary expression.** Different sentence shapes, openings and emotional tone per page; no template repeated 30 times. Per-URL advice must be unique (tested in `tests/market-hub/kazakhstan.test.ts`).
6. **Localize every layer**: greetings, advice, CTA, FAQ, experience text, table labels, alt text, form messages (prefilled WhatsApp text).
7. **No unverified claims.** Flights, visas, prices, halal status and similar facts need an authoritative source and a check date, or are left out. "We do not promise what we cannot verify" is itself a local-trust message.
8. **SEO FREEZE wins over polish.** Indexed title, description, H1/H2/H3, body text, schema and links stay verbatim. Awkward existing labels (e.g. "Private & transfer") go to a separate approval list, not silently changed.
9. **Native review gate.** Before Go Live, a native speaker of the market reviews the new copy. Claude cannot replace this review.

## Where the copy lives

`lib/markets/<market>/hub.ts` (adapter). Components in `components/market-hub/` carry no market text.
