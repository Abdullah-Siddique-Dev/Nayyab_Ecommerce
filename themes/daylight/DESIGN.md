# Design — editorial atelier

Imara — women's wear storefront. Ivory ground, near-black ink, one oxblood
accent (primary button, announcement bar), a gold hairline for ornament, a
light warm footer. Photographs lead; type is set in two
voices. Square corners, no shadows.

Theme folder is still `themes/daylight` (config key `system.theme`); only the
look changed.

## Tokens (`src/pages/all/tailwind.css`)

Contrast measured with the WCAG formula, against `--paper` unless noted.

| Token            | Hex       | Role                                   | Ratio |
|------------------|-----------|----------------------------------------|-------|
| `--paper`        | `#f7f3ec` | page ground                            | —     |
| `--paper-2`      | `#efe8dc` | ground under product photographs       | —     |
| `--stone`        | `#e4dacb` | hover surfaces (`--accent` in shadcn)  | —     |
| `--ink`          | `#1d1a16` | headings, body, outlines               | 15.67:1 |
| `--ink-soft`     | `#6b635a` | captions, prices                       | 5.34:1 (4.85:1 on `--paper-2`) |
| `--oxblood`      | `#5b1f24` | the primary action only                | white on it 12.6:1 |
| `--gold`         | `#a8834b` | rules and marks; text only on `--night`| 3.16:1 on paper (decoration), 4.96:1 on night |
| `--hairline`     | `#ddd3c4` | dividers                               | decoration only |
| `--night`        | `#1d1a16` | spare dark ground (not used by default)| —     |
| `--night-text`   | `#ece4d6` | text on `--night`                      | 13.73:1 on night |

## Type

- **Cormorant Garamond** (OFL): headlines, section titles, wordmark, tabs.
  Hero headline in caps; elsewhere sentence case, italic for the active tab.
- **Jost** (OFL): navigation, body, prices, and every small label
  (`@mixin label`: 0.8125rem, 500, +0.14em, caps).
- Root size is `106.25%` (17px at the browser default). It is a percent so
  the reader's own browser font-size setting still scales the whole store.
  Smallest text anywhere: 0.78rem (≈13px) labels; body copy 1rem (17px).
- Loaded by `FontPreload.tsx` (preconnect + Google Fonts stylesheet).
  Metric-adjusted local fallbacks in `fonts.css`.

## Layout

- Page column 1440px max, gutter `clamp(16px, 4vw, 48px)`.
- Header: one sticky row. Wordmark left (`Logo.tsx` → `headerMiddleLeft`),
  menu widget centre (`headerMiddleCenter`), search/account/cart right.
  Long store names truncate with an ellipsis instead of pushing the icons out.
- Phone: hamburger left, wordmark centre, icons right.
- Footer: light band on `--paper-2` with a hairline top. Store name centred
  in large tracked caps, short gold rule, italic tagline (shop metafield
  `daylight.footer_tagline`); then serif column titles over 1rem links
  (`--ink-soft`, 4.85:1 on `--paper-2`); copyright centred.
- Store name: Settings > Store > Store name. If it is unset, core returns
  "An Amazing EverShop Store"; `Logo.tsx` and `FooterBrand.tsx` show "Imara"
  instead.

## Homepage (theme.json, all editable in the page builder)

| Order | Widget                    | Type                      | Source of the form |
|-------|---------------------------|---------------------------|--------------------|
| top   | Announcement bar          | `announcement_bar` (core) | core               |
| 10    | Editorial hero            | `editorial_hero`          | core slideshow form |
| 20    | Product tabs              | `editorial_product_tabs`  | core collection-stack form |
| 30    | Editorial tiles           | `editorial_tiles`         | core bento-grid form |
| 40    | The atelier               | `brand_story` (core)      | core               |
| 50    | From the journal          | `featured_blogs` (core)   | core               |

The three `editorial_*` widgets live in `extensions/editorial-widgets`. Each
pairs a new storefront component with an existing core admin form and GraphQL
resolver, so there is no custom backend.

Widget notes:

- **Editorial hero**: per slide eyebrow, headline (line breaks kept), sub
  text, primary button (oxblood), secondary text link, desktop + mobile image.
  "Overlay tint: dark" on a slide switches to light type on a dark wash.
  Autoplay pauses on hover, focus, hidden tab, page builder and reduced motion.
- **Product tabs**: up to three collections (core limit). Row title = tab
  label; row "view all" link/label = the button under the grid.
- **Editorial tiles**: 2–4 tiles; each needs a heading and a link (core drops
  tiles without them). Text colour "dark" switches to ink on an ivory wash.

## Build

Production reads `dist/` only. `npm run build:theme` compiles this theme and the
extension; the Dockerfile runs it before `npm run build`.
