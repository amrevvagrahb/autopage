# Redesign report: primeretina-com

Source: https://www.primeretina.com/ (home page only)
Rebuild: `sites/primeretina-com/` (Astro 7.5 + Tailwind 4.3, static output)
Checked: 2026-12-18, on the production build (`npm run build` + `npm run preview`), at 375px and 1280px, in light and dark mode.
Before and after screenshots side by side: open [before-after.html](before-after.html).

## Scorecard: before and after

| Area | Target (guide) | Before | After | Result |
|---|---|---|---|---|
| Font families | 1-2 | 6 | 1 (Figtree, self-hosted variable font) | **Pass** |
| Distinct font sizes | modular scale | 10 desktop, 12 mobile, off-scale (14.592px, 20.064px…) | 6, all on a 1.25 scale (14, 16, 20, 25, 31.25, 39 / 48.8px) | **Pass** |
| Body text size | ≥ 16px | mostly 15px | 16px. The 10 elements under 16px are 14px labels (section eyebrows, "Or call a branch", the review-card label, the hero chip, copyright), not paragraphs | **Pass** |
| Body line-height | ~1.5 | 1.86 | 1.45-1.5 | **Pass** |
| Line length | 45-75 chars | 4 paragraphs over 90 | 0 over 90 | **Pass** |
| Palette | 1 accent, tokenised neutrals | 19 colours, pure #000 ×387 | 16 rendered colours (one cyan accent scale, one neutral scale, warning for stars), all from tokens; no pure black | **Pass** |
| Spacing rhythm | 4/8px grid | 33 values, 17 off grid | 15 values. Off grid: only a 2px icon nudge (centres a 20px icon on a 24px line, commented) and auto margins | **Pass** |
| Contrast (WCAG AA) | 0 failures | 7 desktop, 6 mobile; brand cyan 2.2:1 | **0 failures in all 4 runs** (mobile/desktop × light/dark), 0 elements uncheckable | **Pass** |
| Tap targets ≥ 44px | 0 under | 40 desktop, 37 mobile | 0. The only flag is the hidden "Skip to content" link (1×1 until focused, then 44px tall) | **Pass** |
| Horizontal scroll | none | none | none at either width | Pass |
| Image alt text | meaningful | "Full 1", file names, emojis | every image has descriptive alt text, or empty alt for decoration | **Pass** |
| Heading structure | one h1, no skips | 0 h1, 4 skips | 1 h1, 0 skips | **Pass** |
| Unnamed controls | 0 | 3 | 0 | **Pass** |
| Keyboard focus | visible, logical order | not measured | Tab order follows the page top to bottom; every stop shows a 3px focus ring; focused items are never hidden under the sticky header; menus close with Escape and return focus | **Pass** |
| Dark mode | designed dark theme | none | separate dark palette via `prefers-color-scheme`, contrast re-checked | **Pass** |
| Reduced motion | respected | slider auto-rotates | no auto motion; transitions shortened under `prefers-reduced-motion` | **Pass** |
| Auto-rotating carousel | avoid | 8-slide hero + reviews slider | none | **Pass** |
| Popups / auto bubbles | avoid | WhatsApp "Need help?" bubble | none; the WhatsApp button appears only after the hero scrolls away, and never opens anything by itself | **Pass** |
| Value proposition above the fold | yes | image of text, no h1, no action | h1 "We care for your eyes", one-line lead, location | **Pass** |
| One primary action | 1 per view | none above the fold | "Book an appointment" (WhatsApp), with call buttons as secondary actions | **Pass** |
| Tappable phone / email | `tel:` / `mailto:` | 0 / 0 | every phone number is a `tel:` link and every email a `mailto:` link | **Pass** |
| Requests on first load | small | 169 (44 CSS, 52 JS) | 9 on first load: 1 HTML, 1 CSS file, 1-2 fonts, images (lazy below the fold), no external scripts. Build output 169 KB in total | **Pass** |
| Mobile page length | shorter | ~9,500px | ~12,800px | **Worse.** It's longer because of the sections added in the agreed plan (Services, Branches with maps, review cards). See "Open points" |
| Core Web Vitals | good | needs a real host | needs a real host | Run PageSpeed Insights after deploying |
| Lighthouse / axe, SUS, analytics | | not measurable here | not measurable here | |

The checks script (`.claude/skills/redesign-webpage/checks.js`) could only read `rgb()` colours, and this page uses `oklch()`, so it would have skipped every contrast check. I changed its colour parser to paint each colour on a 1×1 canvas and read back the sRGB value. That works for any CSS colour. The other measurements are unchanged.

## What changed

- **Top of page:** the 8-slide auto-rotating slider is now one static hero: a real h1, the original lead text, a large "Book an appointment" (WhatsApp) button, tap-to-call cards for both branches, and the reception photo.
- **Trust strip (new):** NABH accredited, 10 years, the Google review count, 2 branches.
- **About:** the original text with mission and vision as two short cards, plus the building photo.
- **Why choose us:** the original three features as cards, plus an "Inside our hospitals" photo grid with captions below the images (it used to be slider images with text baked in).
- **Services (new, short):** the 5 services named on the old 10-year slide, each linking to the live Services page.
- **Meet our doctors:** the two doctor Instagram cards merged into one section with photos, names, role and Instagram links.
- **Reviews:** 6 review cards and a summary, built at build time from Google (when a key is set) instead of a third-party widget script.
- **Our branches (new):** a card per branch with a map, address, tap-to-call numbers, email and directions.
- **Instagram:** cut from 8 posts to the 4 newest, built at build time from Behold (when set) instead of the Smash Balloon plugin.
- **Closing CTA:** "Total eye care for all" on a plain card, with Book and Call buttons.
- **Header and footer:** the same links (all pointing to the live site), with keyboard-friendly dropdowns, a full mobile menu, and footer contact details as real links.
- **Removed:** the floating Instagram side tabs, the WhatsApp auto bubble, thick cyan frames and heavy shadows.
- **System:** one accent colour (the brand cyan, darkened where text needs contrast), tokens for every colour, size, radius and shadow, and a separately designed dark theme.

## Still placeholders

These show as dashed "To do" labels on the dev server (`npm run dev`) and are left out of the production build.

| What | Where |
|---|---|
| Opening hours, both branches | `src/content/branches/*.json` → `hours` |
| One-line description for each of the 5 services | `src/content/services/*.json` → `description` |
| Dr. Aravinda Bachu's role or speciality | `src/content/doctors/aravinda-bachu.json` → `role` |
| Qualifications, both doctors | `src/content/doctors/*.json` → `qualifications` |
| Live Google reviews (sample of 9 real reviews shown until then) | needs the key and Place IDs below |
| Live Instagram feed (sample of 4 real posts shown until then) | needs the Behold feed ID below |

## Accounts and keys still needed

Put them in `sites/primeretina-com/.env.local` yourself (copy `.env.example`). The page works without any of them.

| Key | What it does | Where to get it |
|---|---|---|
| `GOOGLE_PLACES_API_KEY` + a `placeId` in each branch file | live rating, review count and reviews for both branches | Google Cloud console, Places API (New); needs billing enabled |
| `BEHOLD_FEED_ID` | live Instagram posts | behold.so, connected to @primeretinaeyecarecentre |
| `PUBLIC_WHATSAPP_NUMBER` (optional) | changes the booking number | already defaults to +91 70752 04202 from the live site |

Data from Google and Behold only refreshes when the site rebuilds. Set up a daily scheduled rebuild (a build hook) when you deploy.

## Open points

- **Images are hotlinked** from primeretina.com. Downloading them into the project, which also gets the full-size About photo (the current one is a soft 640×720 thumbnail), is waiting for your OK. The list is in `audit.md` §4.
- **The review count is stale.** The page says 4,163 (from the old widget). Google Maps currently shows 4,735 for Himayatnagar and 1,018 for Gachibowli. The live numbers appear once the Places key is added.
- **No map pin on phones.** On phones Google's keyless map embed shows a simple map without the red pin. A free Maps Embed API key would show it.
- **Mobile length:** if the page should be shorter on phones, the easiest cuts are the services grid (to a single "Our services" link row) and a single review card instead of 6.

## How to deploy (when you want to)

- **Netlify:** base directory `sites/primeretina-com`, build command `npm run build`, publish directory `dist`. Add the env vars in the site settings.
- **Cloudflare Pages:** root directory `sites/primeretina-com`, same build command and output directory.

You connect the hosting account and repository yourself. Nothing has been deployed or published. After deploying, run PageSpeed Insights on the live URL to measure Core Web Vitals.
