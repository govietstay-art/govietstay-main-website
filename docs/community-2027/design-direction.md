# GoVietStay Community 2027 — design direction and preview

Owner brief: ops-hub #40 and the CEO creative addendum (comment 7868333855).
Status: **preview only, not released.** No backend, schema, auth, URL or metadata change.

## 1. What already exists (verified in source, 19/12/2026)

| Piece | Where | State |
| --- | --- | --- |
| Public page | `app/community/page.tsx` → `components/community/CommunityBoard.tsx` | Live at `/community`, canonical + OG set |
| Post detail | `app/community/post/[id]/page.tsx` | Server-reads published posts only, own metadata |
| Moderation | `app/community/moderate/page.tsx` | `robots: noindex`, moderator-gated |
| Data | `supabase/migrations/20261114100000_community_stories_mvp.sql` (+ RLS patch) | `gvs_community_posts / _comments / _likes / _moderators`, private image bucket |
| Auth | Supabase email OTP + Google OAuth | Already wired in the board |
| Safety | RLS (published / own / moderator), rate-limit triggers (3 posts & 12 comments per 10 min), 5 MB JPG/PNG/WEBP bucket, signed URLs | Already in place |

`kind` is only `story | question`. **No schema change was made**: "Hidden Vietnam" is therefore an
editorial rail built from the existing `/secret` guides, not a third post type.

## 2. Problems found in the current page

1. Hero background is `hero-hoian-new.png`, **2.4 MB** → production Lighthouse mobile LCP **17.9 s**, performance 63.
2. Reads as a plain form on paper: no visual identity, nothing that says "Vietnam" or "GoVietStay".
3. The page opens on an empty feed with no reason to post and no editorial content to read.
4. No photo preview before upload, and no consent step for photos of other people.
5. Nothing tells a visitor who answers their question, so "Ask a Local" is not visible as a promise.

## 3. The design

**Signature identity — "the journey line".** Lantern gold (`#d9a441`) over deep moss (`#0e2a22`) on
warm paper (`#faf6ee`); an editorial serif display face paired with the system UI sans; gold rules,
dot markers and a thin light-grain layer over the hero, taken from lantern light on the Hoi An river.
Recognisable as GoVietStay and not borrowed from any social network.

**Cinematic hero.** Real Hoi An lantern-boat photograph, re-encoded to a **77 KB WebP** (from 2.4 MB),
behind a two-stop veil plus a warm radial light. Controlled parallax: a single `requestAnimationFrame`
scroll handler writes one CSS variable, the image moves on `transform` only, and it stops once the
hero is off screen. Headline in display serif with an italic gold second clause.

**Three doors.** Vietnam Moments · Ask a Local · Hidden Vietnam. The first two open the composer in
the right mode and focus the field; the third jumps to the editorial rail.

**Hidden Vietnam rail.** Six to nine real `/secret` guides, clearly labelled "GoVietStay editorial
guides, not member posts", linking to the existing `/secret/<slug>` pages. Photos are cropped from
GoVietStay's own guide artwork and re-encoded to 40–90 KB WebP.

**Composer first.** Story/question switch, auto-saved draft, optional name and place, **photo preview
before sending** and a **consent checkbox** (photographer's right + everyone shown agrees + no
children's faces) that blocks the submit when a photo is attached. A floating "Share a moment"
button follows on mobile and hides itself when the composer is on screen.

**Motion.** Scroll reveals via `IntersectionObserver` (opacity + translate only), card lift and image
zoom on hover, like-button pop, gold underline wipe on the doors, modal rise. No animation on form
fields. `prefers-reduced-motion` disables every transition, the parallax and the reveals, and the
reveal elements are forced visible, verified by screenshot.

**Welcome film.** Optional, click-to-play, `preload="none"`, poster image, muted until the visitor
chooses. The slot stays empty until the clip clears rights, so nothing heavy loads today.

## 4. Measurements (local production build, mobile Lighthouse)

| | Live `/community` | This preview |
| --- | --- | --- |
| Performance | 63 | 62 |
| LCP | 17.9 s | **2.8 s** |
| CLS | 0 | 0 |
| Accessibility | 96 | **100** |
| SEO | 100 | 100 |
| Page weight | 2.4 MB hero alone | 0.89 MB total |

Lab figures, not field data. TBT is dominated by GTM/GA on both and is unchanged by this work.
No horizontal overflow and exactly one `h1` at 360 / 390 / 768 / 1280 / 1440 px.

## 5. What is deliberately not here

No new tables, columns, roles, APIs, credentials or dependencies. No user profiles, maps, follower
graph, notifications, auto-translation or AI replies. No invented posts, reviews, member counts or
activity numbers. No autoplay sound, no WebGL, no web fonts.

## 6. SEO

The `h1` stays **"Every journey has a story."** exactly as published. *"Ask a local. Share a moment.
Find what the guidebooks skip."* sits under it as a supporting line in gold italic, not as a heading.
Title, description, canonical, OG, the URL and the route structure are untouched. Verified: one `h1`
with that exact text at 360 / 390 / 768 / 1280 / 1440 px.

## 6b. Ask a Local — how the community starts without fake posts

Five questions guests really ask, drawn on the journey-line motif. Each carries a short answer that
points at a GoVietStay page that already exists and is already published — `/visa`, `/esim`,
`/travel`, `/local-food`, `/secret` — plus an "Ask about this" button that opens the composer with
that question pre-filled as a real member question.

Nothing is attributed to a guest, no post, review, rating or member count is invented, and no new
factual claim is made: each answer describes where the current information lives rather than
restating a figure that could go stale. The block is labelled "GoVietStay editorial".

## 7. Evidence

`docs/community-2027/evidence/`: before/after at 390 px and 1440 px, and the reduced-motion render.
The local screenshots show "Community is being configured" because the local build has no Supabase
keys; the Vercel preview, which has them, shows the live composer and feed.
