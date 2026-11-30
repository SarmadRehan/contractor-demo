# Contractor Demo: Generic Sample Website for US Home Contractors

A sample website for US home contractors (remodelers, general contractors and single trades such as
electricians), in English and Spanish. It is **not** about one real business: one deployed site is
personalised per prospect through the link. Banners at the top and bottom say it's a demo by Sarmad
Rehan and not a live site. It is unlisted (`noindex`).

Live demo: https://sarmadrehan.github.io/contractor-demo/

## Personalising the link

Add any of these settings to the link. Anything missing falls back to the sample.

| Setting | Example | Without it |
| --- | --- | --- |
| `name` | `name=Oak+%26+Iron+Remodeling` | "Your Contracting Co." |
| `city` | `city=Houston` | "your area", and no map |
| `state` | `state=TX` (two-letter code) | city shown alone |
| `phone` | `phone=713-555-0100` (any US format) | (555) 555-0123, a reserved fictional number |
| `email` | `email=hello@example.com` | email buttons hidden |
| `color` | `color=1e3a8a` (hex, `#` optional) | tape-measure gold `#e0a82e` |
| `areas` | `areas=Katy,Spring,Pearland` (up to 10) | no area list |
| `services` | `services=kitchen,bath` (shown in this order) | all nine trades |
| `license` | `license=TECL+12345` (exactly as they give it) | nothing says the business is licensed |
| `lang` | `lang=es` opens the page in Spanish | English; visitors can always switch |

`services` accepts `kitchen`, `bath`, `flooring`, `outdoor`, `roofing`, `additions`, `electrical`,
`painting` and `commercial`.

A remodeler, in Spanish:

```
https://sarmadrehan.github.io/contractor-demo/?name=Oak+%26+Iron+Remodeling&city=Houston&state=TX&phone=7135550100&services=kitchen,bath,flooring&lang=es
```

An electrician:

```
https://sarmadrehan.github.io/contractor-demo/?name=Bright+Line+Electric&city=Houston&state=TX&phone=7135550100&services=electrical&color=f97316
```

- Encode `&` in a name as `%26` and spaces as `+`.
- **Color:** use the prospect's logo color. Any color works: the page lightens or darkens it where
  text needs WCAG AA contrast, and picks black or white for button text (`src/lib/color.ts`).
- Values are validated and capped (`src/lib/prospect.ts`). Invalid ones are ignored, and everything
  is rendered as plain text.
- **Link previews** (iMessage, WhatsApp, Instagram DMs) show the generic title, because the site is
  static and previews don't run JavaScript. The browser tab shows the prospect's name.

## Main features

- **Tape-measure before/after slider:** two drawings of the same kitchen wall. Pulling the tape
  uncovers the remodeled one. It works with mouse, touch (vertical swipes still scroll) and keyboard,
  and tells screen readers how much is remodeled. It's labelled "Illustration: your project photos go
  here." (`src/components/TapeSlider.tsx`, `KitchenScenes.tsx`). Links without `kitchen` show a photo
  instead.
- **Only the prospect's trades:** `services` controls the hero text, service grid and form options.
  The grid fills whole rows for any number of trades (`src/lib/layout.ts`). A single-trade link skips
  the job picker.
- **English and Spanish:** an EN/ES switch changes all text, the tab title, the page language and the
  map. Anything typed in the form stays. All text is in `src/data/copy.ts`; TypeScript and a unit test
  check that the two languages match.
- **Estimate form that sends nothing:** one or more jobs, property type, start time, name, phone, ZIP
  and notes. It has no action and makes no request. Submitting opens a "Nothing was sent" panel with
  what the business would receive (`src/components/EstimateForm.tsx`). "Estimate this job" on a
  service preselects that job.
- **Photos by text:** a link that opens a text message to the business.
- **Service area:** a Google Maps embed of the city (a city search, so no business card appears).
- **Mobile action bar:** Call, Free estimate, Text.

## Confirm with each client before going live

The text is sample copy. Confirm or remove each of these:

- Free estimates and free first visits (hero, steps, form, contact)
- A written scope, price and schedule before work starts (hero, steps, questions)
- Updates during the job, then a final walkthrough with fixes (steps)
- The work listed under each trade (`services.items` in `src/data/copy.ts`)
- Help with permits, buying materials and providing proof of insurance (questions)
- **License:** rules differ by state and trade, and some states require the number in advertising. The
  page says a business is licensed only when the link has `license`, so check that number with the
  state first.
- **Spanish:** check that the client can serve customers in Spanish, and have a fluent speaker review
  the text.

There are no prices, ratings, reviews, testimonials or years in business. Never use one contractor's
project photos to pitch another.

## Design

- Black, graphite and concrete gray, with a tape-measure gold accent. `?color=` replaces the accent
  everywhere, including the tape and the remodeled kitchen's hardware.
- Archivo throughout. Headlines use its condensed width, like truck-door lettering, which also leaves
  room for longer Spanish words.
- The only automatic motion is one pull of the tape on load. It's off when the visitor prefers reduced
  motion.

## Photos

All from Unsplash, free under the [Unsplash License](https://unsplash.com/license) (commercial use,
no attribution required). Each was checked as "Free" on its own page (not Unsplash+) on 2026-11-30.
The footer says they're stock photos and don't show the company's work.

| File | Unsplash page |
| --- | --- |
| `kitchen.jpg` | https://unsplash.com/photos/a-large-kitchen-with-a-center-island-in-the-middle-of-the-room-2M3QePaxX6E |
| `bathroom.jpg` | https://unsplash.com/photos/modern-bathroom-with-double-vanity-and-walk-in-shower-6YEMkA-2ji8 |
| `flooring.jpg` | https://unsplash.com/photos/an-empty-room-with-a-fireplace-and-shelves-StVCRf3DqBY |
| `outdoor.jpg` | https://unsplash.com/photos/a-wooden-bench-sitting-under-a-wooden-pergoline-mNgxr1qMDxI |
| `roofing.jpg` | https://unsplash.com/photos/two-men-working-on-the-roof-of-a-house-RGkNFjRPyO0 |
| `additions.jpg` | https://unsplash.com/photos/construction-worker-in-hard-hat-on-building-frame-X1P1_EDNnok |
| `electrical.jpg` | https://unsplash.com/photos/man-in-brown-and-white-plaid-dress-shirt-and-yellow-hard-hat-holding-black-and-orange--0-kl1BjvFc |
| `painting.jpg` | https://unsplash.com/photos/a-close-up-of-a-paint-roller-on-a-paint-roller-jo4CWjIw4Wc |
| `commercial.jpg` | https://unsplash.com/photos/a-large-room-with-windows-and-a-ladder-Dqvb5xO0_Vg |
| `measuring.jpg` | https://unsplash.com/photos/person-holding-black-and-green-power-tool-NGGkGzslIaM |

The kitchen drawings are original SVGs made for this site.

## Stack

- Next.js 15 (App Router) with static export (`output: "export"`)
- TypeScript (strict) and Tailwind CSS v4
- Font via `next/font`: Archivo, with its width axis
- Hosted on GitHub Pages from the `gh-pages` branch

## How personalisation works

- The page is prerendered with the sample details in English. `SiteProvider` reads the query string
  with `useSyncExternalStore` (sample values on the server, parsed values on the client, so there's
  no hydration mismatch). It sets the accent CSS variables and page language, and renders the
  `<title>`.
- An inline script in `<head>` hides the page only when the link carries settings, until they are
  applied (2.5s fallback). The script is a fixed string; nothing from the URL goes into it.

## Project layout

```
src/
  app/            layout (font, metadata, pending script), page, global styles and @theme tokens, icon
  assets/images/  Unsplash photos, imported statically
  components/     one component per section, plus SiteProvider, TapeSlider and KitchenScenes
  data/           copy.ts (all text, English and Spanish), photos.ts
  lib/            prospect.ts (link settings), color.ts (accent shades), layout.ts (services grid)
tests/            lib.test.ts: link settings, hostile input, contrast, grid rows, matching languages
```

## Commands

```bash
npm install
npm run dev      # http://localhost:3000/?name=Test+Co&services=roofing&lang=es
npm test         # unit tests (esbuild + node:test)
npm run lint
npm run build    # static export in out/
npm run deploy   # build with the /contractor-demo base path and push out/ to gh-pages
```
