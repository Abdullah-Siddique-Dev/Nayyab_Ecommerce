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

## Homepage (theme.json 0.3.0, all editable in the page builder)

| Order | Section                | Type                      | Notes |
|-------|------------------------|---------------------------|-------|
| top   | Announcement bar       | `announcement_bar` (core) | oxblood band |
| 10    | Editorial hero         | `editorial_hero`          | autoplays every 7 s, no index; swipe on phones |
| 15    | Service promises       | `trust_strip` (core)      | delivery, cash on delivery, exchanges, stitching |
| 20    | Product tabs           | `editorial_product_tabs`  | New in / The edit / Everything |
| 30    | Editorial tiles        | `editorial_tiles`         | three photo panels |
| 40    | The atelier            | `brand_story` (core)      | |
| 50    | Journal                | `featured_blogs` (core)   | newest three posts |
| 60    | Contact band           | `split_feature` (core)    | links to the Contact landing page |

Hero autoplay stops only in the page builder, while keyboard focus is inside
it, and while the tab is hidden; not on mouse hover. Reduced-motion users get
the slide change without the zoom.

## Our story page (landing page `behind-the-brand`, theme.json 0.4.0)

| Order | Section          | Type                    | Form it uses (core) |
|-------|------------------|-------------------------|---------------------|
| 10    | Cover            | `editorial_cover`       | Banner: image, mobile image, eyebrow, heading, text, 2 CTAs, position, overlay |
| 20    | Story timeline   | `editorial_story`       | Bento grid: per chapter label, heading, text, photo, link (max 5) |
| 30    | Contact band     | `split_feature` (core)  | same widget as the homepage band |

- Cover: position "bottom-left" puts the heading left and the text right;
  overlay "gradient" darkens from the bottom, "overlay opacity" sets how much.
- Timeline: the tile's eyebrow is the stop's label. Chapters now ("The cloth"
  ... "To your door"); put years there ("2019") when the real dates are known.
  A blank line in the text splits it: first paragraph under the heading, the
  rest in the right column. Core requires a link on every chapter.
- Chapters advance every 10 s; they hold while keyboard focus is inside, in a
  hidden tab and in the page builder, never on mouse hover.

## Customer account (theme overrides of core pages)

| File (src/pages)                    | Replaces core            | What it shows |
|-------------------------------------|--------------------------|---------------|
| account/MyAccount, orderList/OrderList | page shells           | header across, menu left, sections right; one column under 900px |
| account+orderList/AccountHeader     | "My account" title       | "Welcome back, {first name}", member since, orders / addresses / latest status |
| account+orderList/AccountNav        | Dashboard / Orders tabs  | Overview, Orders, Addresses, Profile, Sign out; tab row on phones |
| account/AccountRecentOrders         | order rows               | 3 latest orders as cards (components/imara/OrderCard) |
| orderList/CustomerOrders            | order rows               | every order as a card |
| account/AccountInfo, AccountAddressBook | section wrappers     | cards around core's own edit forms (#profile, #addresses) |
| login/LoginPage, register/RegisterPage | centred card          | photo left (public/demo hero-m-2 / hero-m-4), form right |

Order status colours follow core's badge names: success green, warning amber,
destructive red, default sand.

## Images that ship in git

- Product photos: `public/demo/catalog/*.webp` in this theme, stored on
  products as `/assets/demo/catalog/...` (the `/images` resizer reads the
  active theme's `public/`). Attached by the `imara-brand` 1.1.0 migration.
- Journal photos: `/public/imara/journal/*.jpg` at the project root, stored as
  `/assets/imara/journal/...` (blog cards use the URL directly, and `/assets`
  static serving reads the root `public/`). `seed/blog.json` points there.

## Build

Production reads `dist/` only. `npm run build:theme` compiles this theme and the
extension; the Dockerfile runs it before `npm run build`.
