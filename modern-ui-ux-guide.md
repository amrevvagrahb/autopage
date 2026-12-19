# Web Design Guide

How to make a business website that people remember and can use easily. This is the main guide, and it applies to every site.

## How to use this guide

1. Read this file first.
2. Find the business type in the list below and read that guide too. Tell the user which one you picked. If none fits, use this file alone.
3. If the two disagree, the business guide wins on style. It never overrides the must-pass basics (Part 5) or principle 4.

| Business type | Guide |
|---|---|
| Clinics and hospitals (eye, dental, skin, bones, general) | [guides/clinic.md](guides/clinic.md) |

---

# Part 1: Principles

1. **One clear idea.** Every page is built around one idea that comes from what the business does. Someone should remember it after 5 seconds. If the idea would fit any other business, find a better one.
2. **Bold where it counts.** The first screen makes an impression. The sections below support it and don't compete with it.
3. **Real over generic.** Real photos, people, places and facts beat stock pictures and filler.
4. **The main action is always obvious.** One main action per page, visible on the first screen and easy to reach after that. This beats every style rule in this guide.
5. **Rhythm.** Sections differ in size, density and colour, so scrolling never feels like a list.
6. **Remove before adding.** If a box, line, icon or label can go without losing meaning, remove it.
7. **One system.** Colours, sizes, spacing and motion come from shared tokens, even in the boldest sections.
8. **Motion with a reason.** It guides the eye, gives feedback or carries the main idea. It never makes people wait.
9. **Respect the visitor.** No tricks, no surprise popups, no autoplaying sound, plain language.

---

# Part 2: Visual style

## Type
- Make the hero headline huge: about 72-128px on desktop and 40-56px on phones, with a line-height of 0.95-1.1. It must fit without breaking words or pushing the main action off the first screen.
- The hero headline can break the type scale. Everything else follows one scale, with clear jumps between sizes.
- Use 1-2 font families. The headline font should have character and suit the business. Don't pick a default font just because it's safe.
- Body text is at least 16px, with a line-height of about 1.5 and 45-75 characters per line.

## Layout
- No two neighbouring sections share the same layout.
- At most one card grid per page. Use these instead: a split screen, a full-width photo, a large list, a single big statement, overlapping photo and text, or a horizontal row to swipe through.
- Include at least one section that fills the screen and one that is nearly empty.
- Use uneven layouts on purpose. Not everything needs to be centred or split into equal columns.
- Separate things with space, size and colour before using borders, boxes or shadows.
- On phones, design the layout again. Don't just stack the desktop version.

## Photos
- Show the best photo large, edge to edge where the quality allows. Crop with purpose.
- Give all photos one consistent look: similar light, colour and crop.
- Never stretch a small or blurry photo. Show it smaller, or use type and colour instead.
- Text over a photo needs a solid or darkened area behind it, so it's readable whatever the photo shows.

## Colour
- Start from the brand's own colour. Use it in large areas, such as a whole section, not only on buttons.
- One main colour, one neutral scale, and at most one extra accent.
- Change the background at least twice down the page to create rhythm.
- Avoid pure black on pure white. Slightly tinted darks and lights look richer.

## Icons and details
- Use icons only where they help people find or understand something. Use one set, in one style.
- Pick one corner style (sharp, slightly rounded or very round) and keep to it.
- Style the small things too: links, focus rings, form errors, text selection and the footer.

## Dark mode
Optional. Build it only if the user asks. One good theme beats two average ones.

---

# Part 3: Motion

Every site has animation. How much depends on the type of business.

## Levels

| Level | What it includes | Good for |
|---|---|---|
| **Calm** (the minimum) | Signature moment, 1-2 scroll effects, smooth buttons and menus | Clinics, law firms, finance, schools |
| **Lively** | Signature moment, 3-4 scroll effects, photo hover effects | Food shops, salons, gyms, hotels |
| **Showpiece** | Signature moment, animation in most sections, one longer scroll scene | Electronics, fashion, events, creative studios |

- The business guide sets the default level. Without a business guide, start at Lively. The user can move it up or down.
- Even Calm must be noticeable. If someone scrolls the whole page and sees nothing move, it fails.

## Ideas to pick from

| Where | Ideas |
|---|---|
| **Hero** | Headline lines slide into place while staying readable, photo opens up from a small shape, photo comes into focus |
| **Scrolling** | Photo grows to full width, background colour shifts between sections, large text slides sideways |
| **Lists** | Hovering over an item brings up its photo (on phones, the photo is simply shown) |
| **Photos** | Uncovered like a curtain, slow gentle zoom |
| **Buttons and menus** | Arrow slides, underline draws itself, phone menu opens smoothly |

Pick the ones that suit the business. Don't use the same set on every site.

## Timing

| Type | Duration | Use for |
|---|---|---|
| Feedback | 150-300ms | Hover, tap, menus, form states |
| Reveal | 400-800ms | Content easing in as it's scrolled to |
| Signature moment | 600-1200ms, or tied to scrolling | One per page, carrying the main idea |

## Rules

- **One signature moment per page.** It comes from what the business does. Higher levels add more supporting effects, never a second signature moment.
- Vary the effects. The same fade on every section looks like a template.
- The headline and the main action are readable and tappable from the very start, even while something is animating.
- Content must be visible without JavaScript. Never leave text hidden because a script failed.
- Never take over scrolling. Pin at most one section, and keep it short on phones.
- Animate `transform` and `opacity`. Effects like `filter: blur()` are slow on cheap phones, so use them on one element, once.
- With `prefers-reduced-motion`, show the finished state straight away. The page must still look complete. This is the only case where a site has no animation.
- It runs smoothly on an ordinary phone. If an effect stutters, simplify or drop it.
- Prefer CSS. Add GSAP only when a scroll effect needs it.

---

# Part 4: What to avoid

## Looks like a template
- Icons inside circles or tinted squares
- Rows of three or four equal cards, repeated down the page
- A small label above every heading
- Every section built as heading, short intro, then grid
- A pill-shaped badge above the hero headline
- Everything in rounded boxes with thin borders and soft shadows
- A purple or blue gradient with no link to the brand
- A row of statistics that says nothing specific
- Headlines that could belong to any business

## Dated patterns to avoid
- Auto-rotating sliders and carousels
- Text baked into images
- Popups on load, and media that plays sound by itself
- Heavy bevels, strong drop shadows and thick frames around photos
- Parallax on everything
- Crowded menus and tiny fixed-width layouts
- Generic stock photos

---

# Part 5: Must-pass basics

These are strict. A page that fails one isn't finished, however good it looks.

- **Speed:** LCP under 2.5s, CLS under 0.1, INP under 200ms. Compress images (WebP or AVIF) and load the ones further down the page only when needed.
- **Contrast:** at least 4.5:1 for normal text, and 3:1 for large text and for controls.
- **Phones:** no sideways scrolling of the page. Tap targets are at least 44x44px. Check at 375px wide.
- **Keyboard:** everything works without a mouse, and the focus is always visible.
- **Structure:** one h1, no skipped heading levels, useful alt text, and a name on every button and link.
- **Contact details:** phone numbers and emails are real links.
- **Consistency:** colours and spacing come from tokens, with spacing on a 4px grid.

---

# Part 6: Quick scorecard

| Area | Target |
|---|---|
| Main idea | Can be said in one sentence, and fits only this business |
| Main action | Visible on the first screen at 375px and on desktop |
| Hero headline | 72-128px desktop, 40-56px phone |
| Fonts | 1-2 families |
| Body text | 16px or larger, line-height about 1.5, 45-75 characters per line |
| Layout variety | No matching neighbours, at most 1 card grid |
| Colour | 1 main colour used in large areas, background changes at least twice |
| Signature moment | Exactly 1, and the page is complete without it |
| Animation | Matches the chosen level, and is noticeable on one scroll through the page |
| Template look | 0 items from the Part 4 list |
| Dated patterns | 0 items from the Part 4 list |
| Contrast | 0 failures |
| Tap targets | 0 under 44x44px |
| Sideways scroll | None at 375px |
| Headings and alt text | One h1, no skips, 0 missing alt |
| Core Web Vitals | All "good" (measure after it's online) |

---

# Part 7: Inspiration

Take an idea from these, such as a layout, a transition or a type pairing. Never copy a whole page.

- **Style:** Godly, Awwwards
- **Business page layouts:** Land-book, Lapa Ninja, SiteInspire
- **Animation:** Codrops, GSAP showcase

Many award-winning sites are slow or confusing. Borrow the look, then check it against Part 5.

*Last reviewed: December 2026. Check Parts 4 and 7 once a year, because styles change.*
