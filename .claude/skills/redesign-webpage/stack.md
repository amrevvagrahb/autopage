# Default stack and setup

Default: **Astro + Tailwind CSS**, content in Markdown, static output. Change only what the user approved at checkpoint 2, and record it in `redesign-notes.md`.

| Part | Default | Needs from the user |
|---|---|---|
| Framework | Astro (static output) | - |
| Styling | Tailwind CSS v4, tokens in `@theme` | - |
| Content | Astro content collections (Markdown/JSON) | - |
| Slider | Swiper.js, manual only | - |
| Forms | Formspree + WhatsApp chat link | Formspree form ID, WhatsApp number |
| Maps | Google Maps embed iframe | Branch addresses |
| Video | Lite YouTube facade (own component) | Video IDs |
| Instagram | Behold.so JSON feed, fetched at build | Behold feed ID |
| Google Reviews | Places API (New), fetched at build | API key with billing on, Place ID per branch |
| Hosting | Netlify or Cloudflare Pages | Their account (only when they want to deploy) |

## Scaffold

Run from the project root (`redesign/`). Check `node -v` first (Node 20+ needed).

```bash
npm create astro@latest sites/<page-name> -- --template minimal --install --no-git --skip-houston --yes
cd sites/<page-name>
npx astro add tailwind --yes
npm install swiper
npm install @fontsource-variable/<font-name>   # one per chosen font family
```

Add `.env.example` (committed) and tell the user to copy it to `.env.local` with their real values:

```
PUBLIC_FORMSPREE_ID=
PUBLIC_WHATSAPP_NUMBER=        # country code + number, digits only, e.g. 919800000000
BEHOLD_FEED_ID=
GOOGLE_PLACES_API_KEY=
```

Make sure `.env.local` is in `.gitignore`. Never print key values in chat.

## Dev server config

Add an entry to the project's `.claude/launch.json` (create it if missing) so `preview_start` can run the page. Use a different port for each page, starting at 4321.

```json
{
  "version": "0.0.1",
  "configurations": [
    {
      "name": "<page-name>",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["--prefix", "sites/<page-name>", "run", "dev", "--", "--port", "4321"],
      "port": 4321
    }
  ]
}
```

## Folder layout

```
src/
  content.config.ts        # collections: doctors, blog, gallery, branches, testimonials, services (only those the page uses)
  content/<collection>/     # one .md or .json per item
  components/               # Header, Footer, Hero, Section, Card, Slider, ContactForm, MapEmbed, LiteYouTube, InstagramFeed, Reviews
  layouts/BaseLayout.astro  # <html lang>, meta, skip link, header, footer
  pages/index.astro         # the one page being rebuilt
  styles/global.css         # @import "tailwindcss"; @theme { tokens }
  data/samples/             # sample JSON used when an API key is missing
```

## Content collections

Astro 5+ uses loaders in `src/content.config.ts`:

```ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const doctors = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/doctors' }),
  schema: ({ image }) => z.object({
    name: z.string(),
    role: z.string(),
    qualifications: z.string().optional(),
    photo: z.union([image(), z.string().url()]).optional(),
    branch: z.string().optional(),
    order: z.number().default(0),
  }),
});

export const collections = { doctors /*, blog, gallery, branches, ... */ };
```

Use `astro:assets` `<Image>` for local images (WebP/AVIF, width and height set, lazy below the fold).

## Tokens (Tailwind v4)

In `src/styles/global.css`:

```css
@import "tailwindcss";

@theme {
  --color-accent-500: oklch(...);
  --color-neutral-50: oklch(...);   /* ... through 950 */
  --font-sans: "<Font> Variable", system-ui, sans-serif;
  --text-base: 1rem;                /* sizes follow the guide's Part 2 */
  --spacing: 0.25rem;               /* 4px base grid */
  --radius-card: 1rem;
  --ease-standard: cubic-bezier(.2, 0, 0, 1);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}
```

Prefer semantic tokens (`--color-surface`, `--color-text`, `--color-text-muted`, `--color-primary`) over raw color steps, so the look can change in one place. If the user asks for a dark theme, override these tokens in a `prefers-color-scheme: dark` block, with no pure `#000` and contrast checked again.

## Slider (Swiper)

The guide lists auto-rotating carousels as dated. Always:
- no `autoplay`
- `Navigation` (visible arrow buttons, 44px or larger), `Pagination` (clickable), `Keyboard` and `A11y` modules
- `speed: 0` when `matchMedia('(prefers-reduced-motion: reduce)')` matches
- load the script in a `<script>` inside the component, so Astro bundles it only on pages that use it
- consider a CSS scroll-snap row instead when the content is just a few cards

## Forms

- **Formspree:** `<form action={"https://formspree.io/f/" + import.meta.env.PUBLIC_FORMSPREE_ID} method="POST">`. Every input has a visible `<label>`, `autocomplete` and the right `type`. Add a honeypot field named `_gotcha`. Enhance with `fetch` to show inline success and error states without a page reload. Without an ID, show the form with a "form not connected yet" note in dev.
- **WhatsApp:** a link to `https://wa.me/<number>?text=<url-encoded greeting>` with a clear label ("Chat on WhatsApp"). It needs no API.
- **Resend / API route** only if the user chose it at checkpoint 2. That needs the Netlify or Cloudflare adapter and server output for that route.

## Embeds

All embeds load only when needed, to keep the page fast.

- **Google Maps:** `<iframe src="https://www.google.com/maps?q=<url-encoded address>&output=embed" loading="lazy" title="Map of <branch name>" referrerpolicy="no-referrer-when-downgrade">`. One per branch, with the address, hours and a "Get directions" link (`https://www.google.com/maps/dir/?api=1&destination=<encoded address>`) as real text next to it.
- **YouTube:** a `LiteYouTube` component that shows the thumbnail (`https://i.ytimg.com/vi/<id>/hqdefault.jpg`) and a play button, and swaps in the `youtube-nocookie.com/embed/<id>?autoplay=1` iframe only on click. The button has an accessible name ("Play video: <title>").
- **Instagram (Behold.so):** fetch `https://feeds.behold.so/<BEHOLD_FEED_ID>` in the component frontmatter at build time and render the posts as a plain image grid linking to Instagram. Fall back to `data/samples/instagram.json` when there's no ID or the fetch fails. Check the response shape against Behold's docs when first connecting.
- **Google Reviews (Places API New):** at build time, for each branch Place ID:
  ```
  GET https://places.googleapis.com/v1/places/<PLACE_ID>
  X-Goog-Api-Key: <GOOGLE_PLACES_API_KEY>
  X-Goog-FieldMask: displayName,rating,userRatingCount,reviews,googleMapsUri
  ```
  Render the rating, count and up to 5 reviews as HTML, with a "See all reviews on Google" link (`googleMapsUri`), and show each review's author attribution as Google requires. Fall back to `data/samples/reviews.json` without a key. Put Place IDs in the branches collection, not in env.

Behold and Places data only update when the site rebuilds. Suggest a daily scheduled rebuild (Netlify or Cloudflare build hook) when deploying.

## Deploy (only when the user asks)

- **Netlify:** build command `npm run build`, publish directory `dist`, base directory `sites/<page-name>`. Add the env vars in the site settings.
- **Cloudflare Pages:** same build command and output directory, root directory `sites/<page-name>`.

The user connects the account and repository themselves.

## Switching to Next.js

Only if approved at checkpoint 2. Use `npx create-next-app@latest sites/<page-name> --ts --tailwind --app --eslint --src-dir --import-alias "@/*" --use-npm --yes`, keep the same tokens in `globals.css`, Markdown content via a small loader in `src/lib/content.ts`, and the same integration rules above (server components fetch Behold and Places with `revalidate: 86400`).
