---
name: redesign-webpage
description: Rebuild one existing webpage from its URL as a modern Astro + Tailwind page that follows this project's modern-ui-ux-guide.md, working back and forth with the user through approved checkpoints (audit, section plan and stack, design direction, section-by-section build, final check). Only the page at the given URL is rebuilt, not the rest of the site. Use when the user gives a URL and asks to redesign, rebuild, modernize or refresh that page, or asks to continue a page redesign in progress.
argument-hint: <url>
---

# Redesign a webpage

Rebuild the single page at `$ARGUMENTS` following the guide at `modern-ui-ux-guide.md` (project root). If no URL was given, ask for one.

## Scope: one page only

- Rebuild only the page at the given URL. Don't visit, audit or rebuild the site's other pages.
- Keep the page's header and footer, but links to other pages point to their original URLs on the live site.
- If the user asks for another page, that's a new run of this skill with that page's URL, in its own folder.

## Ground rules

- **Work in checkpoints.** Stop at the end of each checkpoint, show the result, and wait for the user's OK before moving on. Never run several checkpoints in one go. If the user asks for a change, redo only that part and show it again.
- **The guide is the source of truth.** Read `modern-ui-ux-guide.md` at the start of every session. Its principles, metric targets and "dated patterns to avoid" override anything in this skill.
- **Keep the page's real content.** Rebuild the look, structure and code, but keep the original text, services, people and facts. Don't invent content. Mark anything missing as a placeholder (`[TODO: ...]`).
- **Wording that must not change.** Other text can be reworded for clarity if the meaning stays the same. Copy these word for word, even if they read badly. If one looks wrong or misspelled, tell the user instead of fixing it:
  - **Names:** business, people, branches, brands, products, equipment.
  - **Technical terms:** medical, legal, financial or other specialist terms, including the names of services, treatments and conditions.
  - **Credentials:** job titles, specialities, qualifications, licences, accreditations, awards.
  - **Claims:** "best", "first", "only", "painless", success rates, guarantees, comparisons, results. Don't soften, strengthen or add any.
  - **Numbers:** prices, offers, dates, years of experience, counts, ratings, measurements.
  - **Contact details:** phone numbers, emails, addresses, opening hours.
  - **Other people's words:** reviews, testimonials, quotes, social media captions. Shortening is fine only if the cut is clearly marked.
  - **Legal and safety text:** disclaimers, terms, privacy and consent text, warnings, medical advice, eligibility, refund and insurance details, copyright lines.
  - **Official statements:** slogans, mission and vision.
- **Buttons say what actually happens.** A label must match what the tap does, and any pre-filled message must match the label. A WhatsApp link is "Chat on WhatsApp", not "Book an appointment". Use "Book" only when the visitor gets a confirmed slot from a real booking system. Use "Request an appointment" only if the user confirms that the business handles requests that way.
- **Images:** download the images the rebuilt page uses into `src/assets/images/` without asking, and use the local copies. Don't link to images on the original site. Only download image files shown on the given page, in the largest version available. If one can't be downloaded, use a neutral placeholder and tell the user.
- **Keys and accounts:** never create accounts or type keys. Put placeholders in `.env.example`, and ask the user to create the accounts and paste their keys into `.env.local` themselves. Every integration must work with sample data when its key is missing.
- **Keep it local.** The rebuild belongs to the site's owner, so don't publish it as an artifact or deploy it anywhere unless the user asks.
- **Record decisions.** Keep `sites/<page-name>/redesign-notes.md` up to date after every checkpoint (see the template at the end).

## Setup

1. `page-name` = the domain without `www.`, plus the page path, with dots and slashes replaced by dashes (`www.abcclinic.in` becomes `abcclinic-in`; `www.abcclinic.in/about-us` becomes `abcclinic-in-about-us`). Work folder: `sites/<page-name>/`.
2. **Resuming:** if `sites/<page-name>/redesign-notes.md` exists, read it and continue from the checkpoint it records. Say where you're picking up.
3. Read `stack.md` (next to this file) before scaffolding or adding any integration.

## Checkpoint 1: Audit

1. Open the URL in the built-in browser (`preview_start` with `url`). Read the page with `get_page_text`, and use `read_page` for the structure.
2. Screenshot it at desktop width, then at mobile width (`resize_window` preset `mobile`, reload, screenshot). Scroll and take more screenshots if the page is long. Reset to `desktop` afterwards.
3. Run `checks.js` at both widths: read the file and pass its full contents to `javascript_tool`. It returns JSON measurements.
4. Write `sites/<page-name>/audit.md` with:
   - **Content inventory:** every section of the page in order, its content, and repeated items (doctors, posts, gallery images, branches, testimonials, services), with counts.
   - **Scorecard:** each row of the guide's quick scorecard that can be measured from the page (fonts, palette, spacing, type scale, contrast, tap targets, horizontal scroll, images without alt, dated patterns), with the measured value and pass/fail. Mark rows that need real users or tools (SUS, VisAWI, analytics) as "not measurable here".
   - **Top problems:** the 5-10 that matter most, in plain language.
5. **Stop.** Show the screenshots and summarize the audit. Ask: which sections to keep, drop or add.

## Checkpoint 2: Section plan and stack

1. Propose the new section order for the page, what goes in each section, and the page's one primary action (guide principle 4). Say which business guide applies and which animation level you suggest (Calm, Lively or Showpiece, see the guide's Part 3), with the signature moment in one line.
2. Propose the stack. The default is in `stack.md`: Astro, Tailwind, Markdown content collections, Swiper, Formspree + WhatsApp, Google Maps embed, lite YouTube, Behold.so, Google Places reviews at build time.
   - Suggest **Next.js** instead only if the page needs real app logic: patient logins, live booking, dashboards. Say why.
   - Suggest a **headless CMS (Sanity)** only if the user says non-technical staff will edit the content.
   - Leave out any integration this page doesn't use.
3. List which accounts or keys the user will need to set up.
4. **Stop.** Ask for approval or changes.

## Checkpoint 3: Design direction

1. Scaffold the project as described in `stack.md`, then download the images for the approved sections (see Ground rules).
2. Define the design tokens in `src/styles/global.css` (Tailwind `@theme`), following the guide's metrics:
   - 1 primary accent color, a neutral scale of 9-11 steps, and success/warning/error colors. Text pairs meet 4.5:1 contrast. Pick an accent that fits the brand's existing color unless the user wants a change.
   - One theme only. Add a separately designed dark theme only if the user asks for it.
   - 1-2 font families (prefer a variable font, self-hosted through Fontsource), a hero headline size and a type scale that follow the guide's Part 2 and the business guide, body line-height about 1.5.
   - A spacing scale on a 4px/8px grid, one corner radius family, a soft shadow scale, and motion durations from the guide's Part 3.
3. Build the header and **2-3 different versions of the hero** (the first section), each with its animation working. Nothing else yet.
   - They must differ clearly in layout, headline font, use of colour and signature moment, not only in details. Make at least one of them bolder than feels safe.
   - All of them use the same real content and pass the guide's must-pass basics.
   - Put each on its own temporary page (`src/pages/options/a.astro`, `b.astro`, `c.astro`), with its token changes limited to that page. Give each a short name and one sentence on the idea.
4. Add a dev server config for the page to `.claude/launch.json` (see `stack.md`), start it with `preview_start`, and screenshot each version at desktop and mobile widths.
5. **Stop.** Show the versions side by side, say which one you recommend and why. Screenshots can't show animation, so leave the first one open in the browser pane, give the link to each, and ask the user to try them at desktop and phone size. Ask which one to build on. They can also mix parts, such as the layout of A with the colours of B.
6. After the user picks, move that hero to the real page, put its tokens in `global.css`, delete `src/pages/options/` and any unused fonts, and record the choice in the notes. If they asked for a mix or changes, show the result and get their OK before Checkpoint 4. The footer is built in Checkpoint 4.

## Checkpoint 4: Build, section by section

Build the rest of the page in the approved section order. For each section, or a small group of related ones:

1. Put repeated content (doctors, posts, gallery items) in content collections (`src/content/`), and build the section from components.
2. Use only token values: no one-off hex colors, pixel values or arbitrary Tailwind values (`[...]`) unless there's a reason, noted in a comment.
3. Every interactive element gets hover, focus-visible and active states. Tap targets are at least 44x44px. Animation respects `prefers-reduced-motion`.
4. Show it in the browser pane (desktop and mobile screenshots), and leave the live page open so the user can try the animation.
5. **Stop.** Ask "approve, change, or next?"

## Checkpoint 5: Final check

1. Run `npm run build` and fix any errors. Then run `npm run preview` (or keep the dev server) and open the page.
2. Run `checks.js` at mobile (375px) and desktop widths. Fix every failure: contrast, overflow, tap targets, missing alt text or labels, heading order, one-off colors.
3. Tab through the page with the keyboard to confirm the focus order and that the focus is always visible.
4. Write `sites/<page-name>/report.md`: the scorecard before and after, what changed, what's left as placeholders, which accounts and keys are still needed, and how to deploy (`stack.md`). Suggest running PageSpeed Insights after deploying, since Core Web Vitals need a real host.
5. **Stop.** Show before and after screenshots side by side and summarize the report. Ask for sign-off or another round.

## How to end each checkpoint

End with:
- what was done, in 2-4 lines
- the screenshots or files to look at
- one question, alone on the last line: what you need the user to decide

## redesign-notes.md template

```markdown
# Redesign: <page-name>

Source: <url>
Current checkpoint: <1-5> (<name>), <status: waiting for approval | in progress>

## Decisions
- <date>: <decision>

## Stack
<final stack, with anything changed from the default and why>

## Tokens
<accent, fonts, type ratio, radius: a short summary>

## Sections
- [x] Header
- [x] Hero
- [ ] Services
- [ ] Footer

## Waiting on the user
- <account or key, content>
```
