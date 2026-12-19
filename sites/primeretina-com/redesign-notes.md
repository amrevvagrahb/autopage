# Redesign: primeretina-com

Source: https://www.primeretina.com/
Current checkpoint: 5 (Final check), waiting for sign-off

## Decisions
- 2026-12-18: Audit done (`audit.md`, `audit-screenshots/`).
- 2026-12-18: User approved the suggested keep / change / drop / add list: keep header, intro, Why Choose Us, reviews, footer, WhatsApp; replace the slider with a single hero + trust strip; shorten Mission/Vision; merge doctor Instagram cards into "Meet our doctors"; cut the Instagram feed to 4-6 posts; turn the CTA band into a closing CTA; drop the floating Instagram side tabs; add a two-branch section (map, call, directions, hours [TODO]) and an optional short services list.
- 2026-12-18: User approved the section plan, WhatsApp booking as the primary action, and the stack.
- 2026-12-18: Checkpoint 3 built: tokens, header, hero, footer. Screenshots in `design-screenshots/checkpoint-3/`.
- 2026-12-18: Hero photo uses the full-size reception slide (`slider/cache/442d12…/Prime-Retina-Eye-Care-Centre-12.jpg`, 1024x768), hotlinked from the live site until downloads are approved. The `Slider-2.jpg` cached copy was a 144x60 thumbnail.
- 2026-12-18: Full nav shows from 1280px (xl). Below that, a menu button opens the full list. "Book appointment" stays visible at every width ("Book" on phones).
- 2026-12-18: Footer social links are text, not brand icons, so the page uses only one outline icon set (Lucide).
- 2026-12-18: User approved the design direction (Checkpoint 3).
- 2026-12-18: Checkpoint 4 runs in 4 groups: (1) trust strip, About, Why choose us; (2) services, doctors; (3) reviews, branches; (4) Instagram, closing CTA, floating WhatsApp.
- 2026-12-18: Group 1 built. Screenshots in `design-screenshots/checkpoint-4a/`. Content in collections `features` (3) and `facilities` (4); review count from `src/data/samples/reviews.json`.
- 2026-12-18: Small copy fixes, wording otherwise unchanged: "Prime retina" → "Prime Retina", "Latest Equipments" → "Latest Equipment". Customer reviews are kept verbatim.
- 2026-12-18: Facility photos are the old hero slides (Slider-3 OT, Slider-4 diagnostics, Slider-5 Optos, Slider-6 optical), shown as a bento grid with captions on a solid card, not over the photo, so the text contrast doesn't depend on the image. Slider-7 is a 3D render of the Gachibowli branch, kept for the branches section.
- 2026-12-18: About photo is the live site's 640x720 thumbnail and looks soft at full width. The full-size original would fix it once images are downloaded.
- 2026-12-18: User approved group 1.
- 2026-12-18: Group 2 built (Services, Meet our doctors). Screenshots in `design-screenshots/checkpoint-4b/`. Collections `services` (5) and `doctors` (2).
- 2026-12-18: Placeholders: any content field starting with `[TODO` renders as a dashed "To do: …" label in `npm run dev` only (`Todo.astro`, `lib/todo.ts`), and renders nothing in production builds (checked: 0 in `dist/index.html`), so they can't be published by accident.
- 2026-12-18: Services heading "Complete eye care solutions" is from the 10-year slide. Each card links to the live /services/ page (only one services page exists to link to). An "And more" card closes the grid, matching the slide's "And more".
- 2026-12-18: Dr. Sandeep Bachu's role "Retina Specialist" is from the page's own Instagram caption. Dr. Aravinda Bachu's role and both doctors' qualifications are [TODO]. Doctor photos are the live site's 850x460 black-and-white images, cropped to the doctor (object-right).
- 2026-12-18: The footer got a top border, because in dark mode it has the same colour as the doctors section above it.
- 2026-12-18: User approved group 2.
- 2026-12-18: Group 3 built (Reviews, Our branches). Screenshots in `design-screenshots/checkpoint-4c/`.
- 2026-12-18: Reviews come from `src/lib/reviews.ts`. At build time it calls the Places API (New) for every branch with a `placeId`, if `GOOGLE_PLACES_API_KEY` is set. Otherwise, or if the call fails, it uses the 9 sample reviews (verbatim from the live widget). It shows up to 6 reviews, with author links and photos when Google provides them, as Google's attribution rules require. The trust strip count reads from the same source, so it updates with the live data.
- 2026-12-18: Google Maps (seen in the map embed on this date) shows 4,735 reviews for Himayatnagar and 1,018 for Gachibowli. The page still says 4,163, the figure on the live page's widget, until the Places key is added. Heading "Trusted by thousands" is new wording, based on that count.
- 2026-12-18: Branch maps use the keyless Google Maps embed (`maps?q=...&output=embed`), lazy-loaded, searching "Prime Retina Eye Care Centre, <area>, Hyderabad". Both pins checked on desktop. On phones Google serves a lite map without the red pin. The keyed Maps Embed API (free) would show it; optional. In dark mode the maps are dimmed with a filter, since the keyless embed has no dark style.
- 2026-12-18: Added tokens `--color-rating` (warning-600 light, warning-400 dark) for stars, and a `filled` option on `Icon`.
- 2026-12-18: User approved group 3.
- 2026-12-18: Group 4 built (Instagram, closing CTA, floating WhatsApp). Screenshots in `design-screenshots/checkpoint-4d/`.
- 2026-12-18: Instagram comes from `src/lib/instagram.ts`: the Behold feed at build time if `BEHOLD_FEED_ID` is set, otherwise `src/data/samples/instagram.json`. The sample has the 4 newest posts from the live feed (Nipah awareness, a short video, a patient testimonial, Dr. Aravinda Bachu on contact lenses for children), which leaves the holiday greetings out. Alt text describes each image instead of the emojis the live feed used. The second post's alt is neutral because its subject isn't clear from the thumbnail. Grid: 2x2 on phones, 4 across on desktop.
- 2026-12-18: Closing CTA "Total eye care for all" is a solid tint card, not over the old `mobile-pic.png` background, so contrast doesn't depend on a photo. Buttons: Book on WhatsApp plus a call button per branch.
- 2026-12-18: The floating WhatsApp button sits bottom right, appears only after the hero (with its own Book button) scrolls away, is out of the tab order while hidden, never opens a bubble by itself, and is last in tab order (slot "after" in BaseLayout). The footer has extra bottom padding on phones so the button never covers the copyright line. The `data-[hidden=true]:` variant is an arbitrary Tailwind variant, commented in the component.
- 2026-12-18: User approved group 4.
- 2026-12-18: Checkpoint 5: fixed `checks.js` (the skill's audit script) to read any CSS colour via a 1x1 canvas; before, it skipped oklch colours. Checks on the production build at 375px and 1280px, light and dark: 0 contrast failures, 0 tap targets under 44px (apart from the hidden skip link), 1 h1, no heading skips, no overflow, no unnamed controls. Fixes: footer links got `min-w-11` ("Home" was 43.65px wide); star gap 2px to 4px. Keyboard: order follows the page, the focus ring is always visible, nothing is hidden under the sticky header, and the WhatsApp button is the last stop. Report in `report.md`, comparison in `before-after.html`, final screenshots in `design-screenshots/final/`. Preview config `primeretina-com-preview` (port 4322) added to `.claude/launch.json`.
- 2026-12-18: The mobile page is ~12,800px, longer than the original ~9,500px, because of the added Services and Branches sections. Noted in the report with suggested cuts.

## Primary action
**"Book an appointment"** on WhatsApp (+91 70752 04202, the number the live site already uses, with its existing greeting). Secondary: "Call" per branch as `tel:` links. No account needed.

## Section plan (approved)
1. **Header**: logo, the same 9 nav items (dropdowns kept, links to the live site), "Book appointment" button. Mobile: menu button + Book button. NABH badge moves to the trust strip.
2. **Hero**: h1 "We care for your eyes" + subline + location. Primary: Book on WhatsApp. Secondary: call a branch. One photo (reception).
3. **Trust strip**: NABH accredited (both branches), 10 years of care, 4,163 Google reviews, 2 branches.
4. **About** (old intro + Mission & Vision): intro paragraph, Mission and Vision as two short cards, building photo.
5. **Why choose us**: the 3 features, plus the facility highlights from the old slides (laminar OTs with HEPA filters, advanced ocular diagnostics, Optos Daytona ultra-wide fundus photography, premium optical outlet) as a bento grid.
6. **Services (optional)**: Retina Care, Cataract, Glaucoma, Diabetic Eye Care, Laser Treatments, linking to /services/. One-line descriptions [TODO].
7. **Meet our doctors**: Dr. Sandeep Bachu, Dr. Aravinda Bachu, photo + Instagram link + "All doctors" link. Roles and qualifications [TODO].
8. **Reviews**: rating, count, 3-6 reviews in a grid, "See all on Google" + "Write a review".
9. **Our branches**: two cards with address, phones (tel:), email (mailto:), hours [TODO], Get directions, lazy map embed.
10. **From our Instagram**: 4-6 latest posts, "Follow on Instagram".
11. **Closing CTA**: "Total eye care for all" (copy fixed: "We offer a complete range of eye care services to all.") + Book / Call.
12. **Footer**: logo, quick links, both branches, socials, copyright.
13. **Floating WhatsApp button**: kept, no auto bubble, does not cover content.

## Stack (approved)
Astro (static) + Tailwind v4 + content collections (`branches` now; `doctors`, `features`, `services` in Checkpoint 4).
- Installed: Astro 7.5, Tailwind 4.3 (`@tailwindcss/vite`), `@fontsource-variable/figtree`, `@iconify-json/lucide` (rendered by our own `src/components/Icon.astro`, no extra integration).
- Swiper: not used (no sliders). Formspree: not used (booking via WhatsApp + tel:). Lite YouTube: not used.
- Google Maps embed: used (no key).
- Instagram: Behold.so feed at build, sample JSON fallback.
- Google reviews: Places API (New) at build, sample JSON fallback (the 9 reviews on the live page).
- No Next.js, no CMS.
- Dev server: `.claude/launch.json` entry `primeretina-com`, port 4321. Astro dev toolbar turned off.

## Tokens
- **Accent**: brand cyan, hue 215, 11 steps. `accent-400` = the logo's #32bedb (decorative only). Light buttons: `accent-600` #007a90 with white text (5.0:1), hover `accent-700` (6.9:1). Dark buttons: `accent-400` with `accent-950` text (7.4:1).
- **Neutrals**: cool grey, 11 steps (50-950). Light: text `neutral-900` (16.2:1), muted `neutral-600` (6.5:1). Dark: page `neutral-950` #0f1517 (no pure black), text `neutral-100` (16.7:1), muted `neutral-400` (7.5:1).
- **Status**: success, warning, error at 600 (light, ≥ 5:1 on white) and 400 (dark, ≥ 7:1).
- **Semantic tokens** switch with `prefers-color-scheme`: bg, surface, surface-2, border, text, text-muted, primary (+hover, active), on-primary, link, brand, tint, tint-text, focus, footer-*.
- **Font**: Figtree Variable only (self-hosted via Fontsource).
- **Type**: ratio 1.25 from 16px (16, 20, 25, 31, 39, 49px); 14px for meta text only; line-height 1.5; prose max width 40rem.
- **Spacing**: 4px base (`--spacing: 0.25rem`). Content max width 1200px.
- **Radius**: 8, 12, 16, 24px, full. **Shadows**: sm, md, lg, soft and tinted.
- **Motion**: 150, 200, 300ms, `cubic-bezier(0.2, 0, 0, 1)`; all motion off under `prefers-reduced-motion`.
- Tailwind's default colour, font, text, radius and shadow scales are cleared, so only these tokens exist.
- Note for Checkpoint 5: `checks.js` reads colours as `rgb()`, but Chrome reports oklch tokens as `oklch()`, so its contrast check will skip them. Contrast was checked with a script instead; checks.js needs a canvas-based colour conversion for the final check.

## Sections
- [x] Header
- [x] Hero
- [x] Trust strip
- [x] About + Mission/Vision
- [x] Why choose us + facilities bento
- [x] Services
- [x] Meet our doctors
- [x] Reviews
- [x] Our branches
- [x] Instagram
- [x] Closing CTA
- [x] Footer
- [x] Floating WhatsApp

## Waiting on the user
- Sign-off on Checkpoint 5 (report.md, before-after.html)
- Content: one-line descriptions for the 5 services, Dr. Aravinda Bachu's role, qualifications for both doctors
- Image download approval (list in `audit.md` section 4); images are hotlinked from the live site until then
- Later: Behold feed ID, Google Places API key + Place IDs (optional), opening hours, doctor roles/qualifications, service descriptions
