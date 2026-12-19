# Image uniqueness standard (mandatory for every market, starting with Germany 2027)

Owner directive, 19/12/2026, after the Kazakhstan go-live: several different products showed the same photo
(3-island, 4-island and private-sailing tours used one beach; private tour, family tour and airport transfer used the Golden Bridge).
This is now part of the official design standard. Do not ship a market that breaks it.

## Rules

1. **One product, one photo.** Every product / landing card has its own image that matches the service or experience.
2. **No repeats inside a group.** No photo appears on two different product cards in the same group, grid, finder or directory.
3. **Look-alikes count.** Two files with different names but the same shot (crops, resizes, `og/`, `taiwan/`, `travel-kit/opt` copies) are the same photo.
4. **Use the real archive.** Choose from GoVietStay's own photos (`public/tour`, `public/social`, `public/travelers`, `public/og`, `public/taiwan`, Google Maps, official social pages) by destination, product and market.
5. **A photo is shown once per page.** Hero, gallery, aside, related cards and CTA never repeat a shot on the same page.
6. **Look at it.** Review the whole site on desktop and mobile with your eyes (contact sheets + screenshots); code checks alone are not enough.
7. **Rights and consent.** Prefer non-identifying scenery or operations shots. Identifiable guests/children only with a recorded consent; unverified placements are not added.
8. **SEO freeze.** Changing photos must not change title, meta, H1/headings, text, canonical, hreflang, robots, sitemap, schema or social-preview (og/twitter) images of indexed pages.

## How it is implemented (Kazakhstan, reusable)

- `lib/kazakhstanVisuals.ts` maps **every slug to its own hero**; `getKazakhstanOgImage()` keeps the frozen social-preview image.
- `kazakhstanGalleryPool` holds regional, non-identifying scenery; `KazakhstanPage` fills galleries from it and drops any photo already used as the page hero or as a related-card hero.
- Gate before every release: `node scripts/market-qa/image-dups.mjs <origin> <urls.txt>` renders each URL, resolves `<img>` sources (including `/_next/image`), and flags repeated files and perceptual look-alikes (8x8 dHash, Hamming distance <= 6) per page. The hub is expected to list a product in both finder and directory; review those by eye.

## Known, accepted repeat

On the Kazakhstan hub the finder and the directory list the **same product twice** (same product = same photo). Different products never share a photo.
