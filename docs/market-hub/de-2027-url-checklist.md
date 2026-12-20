# GVS-DE-2027 — URL checklist and SEO baseline

Branch `feat/de-2027-market-upgrade` · base `origin/main` @ 848fa61 · ops-hub #39.

**Scope: 13 indexed German URLs + 1 permanent redirect. No URL added, renamed or removed.**

Routes discovered (production `sitemap.xml`, `app/de/seo.ts`, `app/sitemap.ts`, `lib/seo/germanPairs.ts`,
`lib/social/connectContent.ts`, `lib/marketing/mapsRouting.ts` and a scan of every `/de` reference in the repo).
The other sitemaps (`visa-`, `stays-`, `free-esim-`, `travel-kit-`, `local-experiences/`) and the South static
sites contain **no** German URL; the repository has no `vercel.json` rewrite for `/de`.

| # | URL | Type | Changed by this PR |
|---|---|---|---|
| 1 | `/de` | Hub | yes — rebuilt on Market Hub 2027 |
| 2 | `/de/zentralvietnam-private-touren` | Guide | yes — new design + additive blocks |
| 3 | `/de/zentralvietnam-reiseplan` | Guide | yes |
| 4 | `/de/da-nang` | Destination | yes (+ verified rates) |
| 5 | `/de/da-nang-regenzeit` | Guide | yes (+ official sources) |
| 6 | `/de/hoi-an` | Destination | yes |
| 7 | `/de/hue` | Destination | yes |
| 8 | `/de/phu-quoc` | Destination | yes (+ rates + booking request) |
| 9 | `/de/phu-quoc/beste-reisezeit` | Guide | yes (+ official sources) |
| 10 | `/de/phu-quoc/3-oder-4-inseln` | Comparison | yes (+ rates + booking request) |
| 11 | `/de/phu-quoc/mit-kindern` | Guide | yes (+ rates + booking request) |
| 12 | `/de/phu-quoc/individuelle-ausfluege` | Private | yes |
| 13 | `/de/phu-quoc/wo-uebernachten` | Guide | yes |
| 14 | `/de/social` | Shared `ConnectPage` (EN/RU/IT/TW/DE) | **no — not touched** |
| 15 | `/de/danang-regenzeit` | 308 → `/de/da-nang-regenzeit` | **no — redirect unchanged** |

## SEO freeze result — production baseline vs. this build

`node scripts/market-qa/freeze.mjs` — captured from live production before any code change
(`.qa/de-prod-baseline.json`), compared against the preview build. **14 URLs, 0 failures.**
`=` means byte-identical to production.

| URL | Status | Title | Description | Canonical | hreflang | robots | OG | Twitter | JSON-LD | H1–H4 | Text | Links | +H | +Text | +Links |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| /de | 200 | = | = | = | = | = | = | = | = | = | = | = | +42 | +107 | +18 |
| /de/zentralvietnam-private-touren | 200 | = | = | = | = | = | = | = | = | = | = | = | +3 | +34 | +2 |
| /de/zentralvietnam-reiseplan | 200 | = | = | = | = | = | = | = | = | = | = | = | +3 | +25 | +2 |
| /de/da-nang | 200 | = | = | = | = | = | = | = | = | = | = | = | +4 | +37 | +2 |
| /de/da-nang-regenzeit | 200 | = | = | = | = | = | = | = | = | = | = | = | +4 | +41 | +7 |
| /de/hoi-an | 200 | = | = | = | = | = | = | = | = | = | = | = | +3 | +35 | +2 |
| /de/hue | 200 | = | = | = | = | = | = | = | = | = | = | = | +3 | +35 | +2 |
| /de/phu-quoc | 200 | = | = | = | = | = | = | = | = | = | = | = | +6 | +45 | +2 |
| /de/phu-quoc/beste-reisezeit | 200 | = | = | = | = | = | = | = | = | = | = | = | +4 | +40 | +7 |
| /de/phu-quoc/3-oder-4-inseln | 200 | = | = | = | = | = | = | = | = | = | = | = | +6 | +41 | +2 |
| /de/phu-quoc/mit-kindern | 200 | = | = | = | = | = | = | = | = | = | = | = | +6 | +45 | +2 |
| /de/phu-quoc/individuelle-ausfluege | 200 | = | = | = | = | = | = | = | = | = | = | = | +3 | +35 | +2 |
| /de/phu-quoc/wo-uebernachten | 200 | = | = | = | = | = | = | = | = | = | = | = | +3 | +28 | +2 |
| /de/social | 200 | = | = | = | = | = | = | = | = | = | = | = | +0 | +0 | +0 |

Totals: **+90 headings, +548 visible text blocks, +52 links. Nothing removed.**

## Frozen baseline, captured from production on 2026-12-20

### /de
- **Title:** Vietnam auf Deutsch: Zentralvietnam & Phú Quốc | GoVietStay
- **Description:** Deutschsprachige Reiseinformationen für Đà Nẵng, Hội An, Huế und Phú Quốc. Praktische Planung zuerst, private Reiseoptionen erst danach.
- **Canonical:** https://www.govietstay.com/de
- **hreflang:** — (keine, unverändert)
- **robots:** index, follow
- **H1:** Vietnam sinnvoll planen – mit klaren Guides für Zentralvietnam und Phú Quốc.
- **H2:** Wann passt Zentralvietnam? · Wann passt Phú Quốc? · Erst informieren, dann eine Route bauen · Passende Reiseguides · Häufige Fragen · Sie kennen Ihre Reisedaten schon? Wir helfen beim privaten Ablauf.

### /de/zentralvietnam-private-touren
- **Title:** Zentralvietnam individuell: Đà Nẵng–Hội An–Huế | GoVietStay
- **Description:** Zentralvietnam individuell planen: Đà Nẵng, Hội An und Huế sinnvoll verbinden, Reisetempo verstehen und erst danach eine private Route organisieren.
- **Canonical:** https://www.govietstay.com/de/zentralvietnam-private-touren
- **hreflang:** — (keine, unverändert)
- **robots:** index, follow
- **H1:** Đà Nẵng, Hội An und Huế – eine Region, die besser als Route statt als Liste funktioniert.
- **H2:** Warum Đà Nẵng ein guter Ausgangspunkt ist · Drei Tage und fünf Tage sind zwei verschiedene Reisen · Wann eine private Route besonders sinnvoll ist · Diese vier Angaben bestimmen die Route · Passende Reiseguides · Häufige Fragen · Möchten Sie die Route privat und flexibel umsetzen?

### /de/zentralvietnam-reiseplan
- **Title:** Zentralvietnam Reiseroute: 3–5 Tage | GoVietStay
- **Description:** Zentralvietnam Reiseroute für 3, 4 oder 5 Tage: Đà Nẵng, Hội An, Huế und Bà Nà sinnvoll verteilen, ohne die Reise zu überladen.
- **Canonical:** https://www.govietstay.com/de/zentralvietnam-reiseplan
- **hreflang:** — (keine, unverändert)
- **robots:** index, follow
- **H1:** Eine gute Reiseroute lässt Luft zwischen den Höhepunkten.
- **H2:** Kompakt, aber noch sinnvoll · Die angenehmste Balance für viele Erstbesucher · Mehr Tiefe statt mehr Checkpoints · Huế oder Bà Nà, wenn nur eines möglich ist? · Passende Reiseguides · Häufige Fragen · Möchten Sie die Route privat und flexibel umsetzen?

### /de/da-nang
- **Title:** Đà Nẵng Sehenswürdigkeiten 2026/27 | GoVietStay
- **Description:** Đà Nẵng Sehenswürdigkeiten, Ausflüge, Aufenthaltsdauer und Umgebung auf Deutsch. Praktischer Guide für eine Reise zwischen Hội An, Huế und Bà Nà Hills.
- **Canonical:** https://www.govietstay.com/de/da-nang
- **hreflang:** de-DE=https://www.govietstay.com/de/da-nang · en=https://www.govietstay.com/travel/da-nang-travel-guide
- **robots:** index, follow
- **H1:** Đà Nẵng: mehr als Strand – und vor allem ein sehr guter Ausgangspunkt.
- **H2:** Was in Đà Nẵng selbst sehenswert ist · Die stärksten Ausflüge beginnen außerhalb des Zentrums · Wie viele Tage sind sinnvoll? · Wann private Organisation hilft · Passende Reiseguides · Häufige Fragen · Möchten Sie die Route privat und flexibel umsetzen?

### /de/da-nang-regenzeit
- **Title:** Đà Nẵng Regenzeit: Wetter & Plan B | GoVietStay
- **Description:** Đà Nẵng in der Regenzeit: Was von Oktober bis Januar realistisch ist, welche Aktivitäten funktionieren und wie man Hội An, Huế und Bà Nà flexibel plant.
- **Canonical:** https://www.govietstay.com/de/da-nang-regenzeit
- **hreflang:** — (keine, unverändert)
- **robots:** index, follow
- **H1:** Regenzeit heißt nicht „Reise absagen“ – aber die Route muss anders gebaut werden.
- **H2:** Was Regen in Đà Nẵng praktisch bedeutet · Was auch an wechselhaften Tagen funktioniert · Nebel ist nicht dasselbe wie Regen · Warum Flexibilität in dieser Saison mehr wert ist · Passende Reiseguides · Häufige Fragen · Möchten Sie die Route privat und flexibel umsetzen?

### /de/hoi-an
- **Title:** Hội An Sehenswürdigkeiten & Tipps | GoVietStay
- **Description:** Hội An Sehenswürdigkeiten auf Deutsch: Altstadt, beste Tageszeit, Umgebung, Essen und sinnvolle Kombinationen ab Đà Nẵng.
- **Canonical:** https://www.govietstay.com/de/hoi-an
- **hreflang:** — (keine, unverändert)
- **robots:** index, follow
- **H1:** Hội An ist am besten, wenn Sie nicht versuchen, die Altstadt in Rekordzeit abzuhaken.
- **H2:** Was in Hội An wirklich Zeit verdient · Hội An endet nicht an der Altstadtgrenze · Was passt gut mit Hội An zusammen? · Oktober bis Januar anders planen · Passende Reiseguides · Häufige Fragen · Möchten Sie die Route privat und flexibel umsetzen?

### /de/hue
- **Title:** Huế Sehenswürdigkeiten & Tagesausflug | GoVietStay
- **Description:** Huế Vietnam auf Deutsch: Kaiserstadt, Königsgräber, Pagoden, Aufenthaltsdauer und privater Tagesausflug ab Đà Nẵng oder Hội An.
- **Canonical:** https://www.govietstay.com/de/hue
- **hreflang:** — (keine, unverändert)
- **robots:** index, follow
- **H1:** Huế lohnt sich für Reisende, die verstehen wollen, wie Geschichte, Architektur und Landschaft zusammengehören.
- **H2:** Die Kaiserstadt als historischer Mittelpunkt · Königsgräber sind nicht austauschbar · Tagesausflug oder Übernachtung? · Der Weg kann Teil der Reise sein · Passende Reiseguides · Häufige Fragen · Möchten Sie die Route privat und flexibel umsetzen?

### /de/phu-quoc
- **Title:** Phú Quốc Urlaub 2026/27: Tipps & Highlights | GoVietStay
- **Description:** Phú Quốc Urlaub auf Deutsch: Sehenswürdigkeiten, beste Regionen, Reisezeit, Inselerlebnisse und Planung für Paare und Familien.
- **Canonical:** https://www.govietstay.com/de/phu-quoc
- **hreflang:** — (keine, unverändert)
- **robots:** index, follow
- **H1:** Phú Quốc ist nicht nur ein Strand – zuerst die Insel verstehen, dann den Urlaub planen.
- **H2:** Vier Bereiche, vier verschiedene Urlaubsgefühle · Was lohnt sich wirklich? · Wie viele Tage sind sinnvoll? · Wann eine individuelle Route sinnvoll ist · Passende Reiseguides · Häufige Fragen · Möchten Sie die Route privat und flexibel umsetzen?

### /de/phu-quoc/beste-reisezeit
- **Title:** Phú Quốc beste Reisezeit 2026/27 | GoVietStay
- **Description:** Phú Quốc beste Reisezeit auf Deutsch: Trockenzeit, Regenzeit, Wetter nach Saison und Planung für Strand, Schnorcheln und Familien.
- **Canonical:** https://www.govietstay.com/de/phu-quoc/beste-reisezeit
- **hreflang:** de-DE=https://www.govietstay.com/de/phu-quoc/beste-reisezeit · en=https://www.govietstay.com/travel/best-time-to-visit-phu-quoc
- **robots:** index, follow
- **H1:** Beste Reisezeit für Phú Quốc: Warum November bis April besonders gefragt ist.
- **H2:** November bis April · Was sich in der feuchteren Saison ändert · Bootstouren niemals nur nach Kalender wählen · Phú Quốc oder Đà Nẵng im Winter? · Passende Reiseguides · Häufige Fragen · Möchten Sie die Route privat und flexibel umsetzen?

### /de/phu-quoc/3-oder-4-inseln
- **Title:** Phú Quốc: 3 oder 4 Inseln? | GoVietStay
- **Description:** Phú Quốc 3 oder 4 Inseln: Unterschiede bei Dauer, Schnorcheln, Hon-Thom-Seilbahn und Familien. Entscheidungshilfe vor einer privaten Inseltour.
- **Canonical:** https://www.govietstay.com/de/phu-quoc/3-oder-4-inseln
- **hreflang:** de-DE=https://www.govietstay.com/de/phu-quoc/3-oder-4-inseln · en=https://www.govietstay.com/travel/phu-quoc-3-islands-vs-4-islands
- **robots:** index, follow
- **H1:** 3 oder 4 Inseln auf Phú Quốc? Mehr Stopps bedeuten nicht automatisch einen besseren Tag.
- **H2:** Für wen die kompaktere Inselroute passt · Wann Hon Thom den Unterschied macht · Der wichtigste Faktor steht nicht im Prospekt · Mit Kindern lieber einen guten Stopp weniger · Passende Reiseguides · Häufige Fragen · Möchten Sie die Route privat und flexibel umsetzen?

### /de/phu-quoc/mit-kindern
- **Title:** Phú Quốc mit Kindern: Familienurlaub | GoVietStay
- **Description:** Phú Quốc mit Kindern: Hotelregion, Strand, Safari, Inseln, Pausen und private Tagesplanung für Familien mit Baby oder Kleinkind.
- **Canonical:** https://www.govietstay.com/de/phu-quoc/mit-kindern
- **hreflang:** de-DE=https://www.govietstay.com/de/phu-quoc/mit-kindern · en=https://www.govietstay.com/travel/phu-quoc-with-family
- **robots:** index, follow
- **H1:** Phú Quốc mit Kindern: weniger Transfers, mehr gute Pausen.
- **H2:** Die Lage entscheidet über jeden Ausflug · Nicht jeden Tag früh starten · Bootstage mit Kindern realistisch beurteilen · Safari, Wasserpark oder Natur? · Passende Reiseguides · Häufige Fragen · Möchten Sie die Route privat und flexibel umsetzen?

### /de/phu-quoc/individuelle-ausfluege
- **Title:** Phú Quốc individuelle Ausflüge | GoVietStay
- **Description:** Individuelle Ausflüge auf Phú Quốc: private Route für Paare, Familien und kleine Reisegruppen – mit Hotelabholung, flexiblem Tempo und klarer Planung.
- **Canonical:** https://www.govietstay.com/de/phu-quoc/individuelle-ausfluege
- **hreflang:** — (keine, unverändert)
- **robots:** index, follow
- **H1:** Ein privater Tag auf Phú Quốc sollte nicht einfach ein Standardprogramm mit eigenem Auto sein.
- **H2:** Was wir vor einer privaten Route wissen müssen · Natur und ruhigere Inselteile · Inseln, Hon Thom und Sunset Town · Dasselbe Ziel, anderes Tempo · Passende Reiseguides · Häufige Fragen · Senden Sie uns Ihre Eckdaten – wir bauen zuerst den sinnvollen Tag.

### /de/phu-quoc/wo-uebernachten
- **Title:** Phú Quốc: Wo übernachten? | GoVietStay
- **Description:** Wo auf Phú Quốc übernachten? Vergleich von Dương Đông, Ông Lang, Norden und Süden nach Strand, Restaurants, Ruhe, Familie und Ausflügen.
- **Canonical:** https://www.govietstay.com/de/phu-quoc/wo-uebernachten
- **hreflang:** de-DE=https://www.govietstay.com/de/phu-quoc/wo-uebernachten · en=https://www.govietstay.com/travel/where-to-stay-phu-quoc
- **robots:** index, follow
- **H1:** Die beste Lage auf Phú Quốc hängt davon ab, wie Sie Ihre Tage verbringen wollen.
- **H2:** Für kurze Wege und viele Essensoptionen · Für ruhigere Tage und Paare · Für Hon Thom, Khem Beach und Sunset Town · Für Natur und große Attraktionen · Hotelwahl und Ausflüge gemeinsam planen · Passende Reiseguides · Häufige Fragen · Möchten Sie die Route privat und flexibel umsetzen?

### /de/social
- **Title:** GoVietStay Connect: offizielle Kanäle, echte Reisende, geprüfte Kontakte
- **Description:** Schreiben Sie dem echten GoVietStay-Team in Vietnam. Offizielle WhatsApp-, Telegram- und LINE-Kontakte, Fotos echter Gäste, die Geschichte des Gründers und wie Sie einen Zahlungslink prüfen.
- **Canonical:** https://www.govietstay.com/de/social
- **hreflang:** de=https://www.govietstay.com/de/social · en=https://www.govietstay.com/social · it=https://www.govietstay.com/it/social · ru=https://www.govietstay.com/ru/social · x-default=https://www.govietstay.com/social · zh-TW=https://www.govietstay.com/tw/social
- **robots:** index, follow
- **H1:** Entspannt reisen. Mit echten Menschen sprechen.
- **H2:** Schreiben Sie einem echten Menschen aus unserem Team · GoVietStay vor der Buchung prüfen · Echte Gäste. Echte Reisen. · David Tran, unser Gründer · Unsere offiziellen Social-Media-Kanäle · So erkennen Sie, dass wir es wirklich sind · Alles, was wir anbieten, an einem Ort · GoVietStay im Handy speichern · Häufige Fragen von Reisenden · Bereit, Ihre Reise zu planen?
- **H3:** Das sagen unsere Reisenden · Reiseziel-Websites

## Other markets — unchanged

`freeze.mjs` on `/`, `/it`, `/it/booking-policy`, `/kz`, `/kz/phu-quoc-three-islands`, `/ru`, `/ja`,
`/travel` and `/social`: **9 URLs, 0 failures, 0 additions** — this PR does not alter any other market.
