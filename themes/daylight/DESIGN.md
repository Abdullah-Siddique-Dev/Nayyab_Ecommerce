# Daylight

A quiet women's-apparel theme for EverShop. White ground, light type, one muted
sage, hairlines instead of fills. Natural light, concrete and linen.

It is **inspired by** a minimalist Wix women's-apparel template (a public demo
site, studied on 2026-10-04 at 1440px). Only its layout, proportions and tone
were taken. The name, the copy, the photography and the typeface are Daylight's
own: the template sets its type in licensed commercial web fonts (Futura,
Proxima Nova and Brandon Grotesque families), which are not used here. The demo
serves its desktop layout to a narrow desktop browser, so its phone design was
not observed; the phone layout here is EverShop's own responsive behaviour,
restyled.

## What the reference does

Measured from the live page, not eyeballed.

| Thing            | Reference                                                                  |
|------------------|----------------------------------------------------------------------------|
| Ink              | `#2e302f`; secondary `#5c5f5e`                                             |
| Accent           | sage `#647b6e` — badge, primary button, the active menu item               |
| Footer           | a pale sage band `#e7eeea`, then a white strip for the copyright           |
| Edges            | square; 1px outlines; buttons are outlined, the one filled button is sage  |
| Headline         | not a display face: a 17px uppercase **label between two 1px rules**       |
| Type             | everything light (300); the wordmark bold, tracked +5%; menu 14px caps     |
| Columns          | a 980px column; the hero frame is wider, 1126 × 606                        |
| Product card     | 3:4 photograph, 20px gutters, name and price centred, outlined Add to Cart |
| Header           | search top left, icons top right, wordmark centred, menu centred below     |
| Product page     | 498px gallery with thumbnails under it, 355px buy box, uppercase accordions |

## How it maps onto EverShop

| Reference                              | EverShop seam                                   | Done as                                                        |
|----------------------------------------|-------------------------------------------------|----------------------------------------------------------------|
| Header: search left, icons right       | Areas `headerMiddleLeft` / `…Right`             | `layouts.json` moves `SearchBox`; a CSS grid hangs the sides    |
| Menu centred under the wordmark        | `basic_menu` widget in `headerBottom`           | `theme.json` placement; `isMain: true` for the phone hamburger  |
| Rule-label headings                    | the `evershop-*__heading` class hooks           | one SCSS mixin on every shelf, mosaic, FAQ, contact and page title |
| Framed hero, dots only, no text        | `simple_slider` widget                          | settings (`arrowsStyle: hidden`, `aspectRatio: auto`) + a CSS breakout to 1126px |
| Featured items, then a "Shop All" button | `collection_products` widget                  | `display: contents` on its heading row, then `order`            |
| Journal teaser under the shelf         | `featured_blogs` widget                         | `theme.json` placement (sort 30), no `postUuids`: core shows the newest three |
| Product card                           | `ProductListItemRender` (alias chain)           | **fork**: a Sold out flag on the photograph; CSS for the frame |
| Shop page, filters, sort               | `categoryView` / `productListing`               | CSS only                                                        |
| Product page                           | `productView` blocks                            | `layouts.json` puts the description under the gallery; additive `ProductPolicies`; CSS |
| Footer: wordmark + rule, links, contact | `footerTop` / `footerMiddle*` / `footerBottom` | additive `FooterBrand` and `FooterContact`; `footer_menu` widget; CSS |
| Journal                                | `blogHome` blocks                               | `BlogHomeHeader` overridden by key; CSS                         |
| About, Contact, the help pages         | landing pages                                   | `landingPages[]`: Contact (`contact_form`) and the seed's five CMS pages, one `text_block` each |
| Gift card, quick view, prev/next, chat, social bar, newsletter, **sale badge and struck price** | — | not built: no EverShop equivalent, or no backend (core has no special price, FINDINGS #62) |

## Palette

Every pairing measured in sRGB. Ratios are against white unless said.

| Token          | Hex       | Role                                | Ratio  |
|----------------|-----------|-------------------------------------|--------|
| `--ink`        | `#2e302f` | headings, body, outlines            | 13.29:1 |
| `--ink-soft`   | `#5c5f5e` | prices, captions, rules             | 6.45:1  |
| `--sage`       | `#647b6e` | primary fill, active page           | 4.57:1 (white text on it: 4.57:1) |
| `--sage-deep`  | `#4f6558` | hover, links                        | 6.30:1  |
| `--sage-tint`  | `#e7eeea` | footer band, quiet surfaces         | ink on it 11.28:1 |
| `--panel`      | `#eff0ed` | the ground a product photo sits on  | ink on it 11.62:1 |
| `--hairline`   | `#d9dcda` | card edges, dividers                | 1.38:1, decoration only |

Sage does three jobs and no others: the primary action, the active state, the
footer tint. Errors are a warm red (`--destructive #a4423f`, 6.12:1) so they can
never read as the accent.

## Type

**Josefin Sans** (SIL Open Font License), self-hosted, one family for every role.
It comes from the same early-twentieth-century geometric lineage as the
reference's faces, and it covers Vietnamese, which Jost (the nearer Futura
cousin) does not. Three variable subsets ship (latin 28 KB, latin-ext 21 KB,
vietnamese 8 KB), each with its own `unicode-range`, so an English page fetches
only the first.

Josefin has a small x-height, so **the root is 17px, not 16**. It sits on `html`,
not `body`, because core sizes components in rem. A metric-matched fallback
(`size-adjust 95.2%`, measured in Chrome against Arial) keeps the page from
jumping when the real face arrives.

## What is forked, and why

Ladder order, cheapest first. Almost everything is CSS.

- **`components/frontStore/catalog/ProductListItemRender.tsx`** — rung 4. The card
  gains a Sold out flag on the photograph, a slot core's card does not have. It draws
  no sale price: core cannot produce one (FINDINGS #62).
- **`pages/blogHome/BlogHomeHeader.tsx`** — core titles the page with a fixed
  "Blog", a theme cannot ship a dictionary, and the menu says "Journal".
- **`pages/all/Logo.tsx`** — a wordmark when no logo is uploaded.
- Additive, into existing Areas: `FooterBrand`, `FooterContact`, `FontPreload`,
  `productView/ProductPolicies`.

## The catalogue, and how to rebuild everything

28 dresses (17 designs, colour pairs), in three categories by length (Short,
Midi, Maxi), 3 journal posts and 5 pages. The library's 22 bags have no
photographs yet, so they are not used.

```bash
# 1. the catalogue and its photographs (asset-library -> themes/daylight/seed + public)
cd asset-library
npm run theme -- --where garment=dress --tree length \
  --width 1200 --height 1600 --base height --out ../themes/daylight

# 2. the hero slides, composed from the cutouts
cd ../theme-lab
node scripts/hero-daylight.mjs

# 3. the voice: rewrites the seed as Daylight (idempotent), writes theme.json and the lab mocks
node scripts/content-daylight.mjs

# 4. look at it (no database)
THEME=daylight PORT=5301 npm run dev          # http://localhost:5301, and /widget-gallery for every core widget
node scripts/gallery-check.mjs --lab http://localhost:5301 --theme daylight    # the audit: .gallery/daylight/index.html

# 5. check the manifest against the real storefront schema (what a live store would reject)
node scripts/validate-widgets.mjs daylight

# 6. ship it
cd ../themes/daylight && npm run build
```

`content-daylight.mjs` derives every uuid from a name, so running it twice changes
nothing, and a store that installed the theme never sees its widgets re-created.

## Setting up a store

```bash
npm run theme:active -- daylight      # installs theme.json: widgets, six landing pages, metafields, hero images
npx evershop seed --all               # a demo store only: the catalogue, CMS pages and journal (a marketplace install never seeds)
```

**A store that installed 0.1.0** re-runs `npm run theme:active -- daylight --content-only`
(add `--dry-run` first to see the plan). 0.1.0 put an `imageAlt` key on every hero slide, which
the page query rejects: the homepage was a 500. 0.1.1 removes it. A store whose slides were
edited in the page builder after install keeps its own copy (reported as a conflict) and has to
be corrected by hand.

Then, in the admin:

- **Catalog → product image size: 1200 × 1600.** The card frame is the theme's, but
  the image a store requests follows this setting.
- **Shop metafields** `daylight.returns` and `daylight.shipping` hold the two rows
  under the buy box. A row with no value is not drawn, so fill them in.
- **Store settings** (email, phone, address) feed the footer's contact column.

## Menus and links (store-only, 2026-11-11)

The owner's rule: a marketplace install runs `theme:active` and never `evershop seed`, so `theme.json` points only at what
every store has after activation: built-in routes (`/products`, `/blog`), the theme's own landing pages (linked by URN,
because their url_key is generated at install) and the newest products. `node theme-lab/scripts/check-store-links.mjs
daylight` says "store-only", and the content script refuses to write a manifest that is not.

- **Header menu** (unchanged words): Shop (`/products`), About (the "Behind the brand" landing page), Journal (`/blog`),
  Contact (landing page). Only About's target changed (it was the CMS page `/page/about`), so the header is the same
  width; checked at 360, 390, 640, 767, 768, 820, 900, 1023, 1024, 1280, 1440 and 1920: one row, centred under the
  wordmark from 768px, no sideways scroll; below 768px the menu is the button.
- **Footer**: Explore (Shop all, About, Journal, Contact) and Help (Shipping, Returns, Size guide, Our materials); every page
  link is a landing page the theme ships.
- **Landing pages** (six): Contact and the seed's five CMS pages (Behind the brand, Our materials, Shipping, Returns, Size
  guide), one text block each. A landing page shows no page title above its text (the CMS page did).
- **Home page**: the hero slides and "Shop all" go to `/products`; "Featured items" is the newest products; the journal
  teaser names no post. In the lab the shelf's mock still shows six chosen dresses, not the six a seeded store would make
  newest (the last six of `seed/products.json`).
- The seed's CMS pages (`/page/<key>`) still exist on a store that ran the seed; nothing in the theme links to them.

Checked in the lab after the change: the content script run twice gives identical files; `check-store-links` says
store-only; `validate-widgets` and both manifest validators are clean; every header, footer and home-page link opens a
page (200, the landing pages included); the route sweep has 56 routes at 200 with 0 errors and the 404 control; the
widget gallery reports 0 problems and its 54 pictures match the approved baseline. Not checked: an install on a store.

## Decisions and limits

- **Every product list has Add to Cart, the homepage shelf included.** Core's `ProductList` offers it by default
  (FINDINGS #49, fixed in core), and the theme draws it as an outlined full-width button under each card, always
  visible, not on hover. No list is an exception. A product with variants (colour, size...) gets "Select options", a
  link to its page, in the same outlined box, because the customer has to choose (FINDINGS #63). The seed makes that
  most of the shop: 22 of its 28 products are colour pairs in variant groups, and only 6 say "Add to Cart".
- **The Journal teaser shows the newest three posts, not chosen ones** (manifest 0.1.2). A manifest cannot name a store's
  posts (their uuids belong to the store, FINDINGS #52), so the widget carries no `postUuids` and core fills it with
  the latest published posts, which keeps the homepage current as the journal grows. A merchant who wants specific
  posts picks them in the page builder. Its headline is the same rule label as the shelf above it.
- **No sale price, no Sale flag, no struck price.** EverShop cannot show them: core never produces
  a special price (`ProductPrice.resolvers.js`: `special: price // TODO`, FINDINGS #62), so `special` always equals
  `regular`. A theme does not draw what the product cannot do, the same rule as the newsletter, and the lab does
  not mock a sale either. When core can return a lower `special`, a few lines in the card bring it back.
- **Needs a core that has FINDINGS #49, #52, #57, #59 and #63.** On an older core the homepage cards have no button, and the Journal teaser shows nothing (no picks, no
  posts); the banner's and the slides' second button is clear glass in core, so the theme no longer paints it; and the
  teaser is styled through the `evershop-featured-blogs__*` hooks, which an older core lacks, so it would lose its
  headline treatment and its centred sub-text.
- **Text over a photograph is the merchant's scrim to set.** The theme's type is light (300), so white text needs a
  scrim of about half strength: at 50% the gallery's slide still reads 4.1:1 for its 11px eyebrow against the hero
  photograph (bare core reads the same), which the audit reports rather than hides. A heavier scrim is a setting on the
  widget, not a theme rule.
- **No newsletter.** The reference has one; EverShop has no subscription backend,
  and a form that goes nowhere is worse than none.
- **Payment marks are hidden** in the footer. Core draws Visa, Mastercard and PayPal
  whatever the store accepts.
- **Six featured items**, not the reference's three: two clean rows on a desktop and
  three on a phone, with no orphan in a two-column grid.
- **Hero slides have no alt text.** `SlideInput` has no field for it; core falls back to the
  headline, then "Slideshow image". The slides carry no headline, as in the reference.
- **Hero photography is composed**, from the library's cutouts on a pale studio
  floor, because the library has no lifestyle shots. Replace `public/demo/hero-*.jpg`
  with real photographs (2252 × 1212, and 1080 × 1350 for phones) and nothing else
  changes.

## Traps this theme paid for

- **Seven things the theme got wrong sat one widget away from anything it ships**, until the widget gallery
  (`/widget-gallery` in the lab) put every core widget on one page: a banner headline in ink on a dark scrim, a banner
  button that was white on white, a shelf sub-text left under a centred heading, a stack with off-centre row titles, a
  Journal teaser outside the headline treatment, a menu dropdown in the wrong case, and a form button at the wrong
  weight. The audit now reports 0 problems and all text on a flat colour passes AA.
- **Any colour on the heading element defeats the widget.** `h1…h6 { color: … }` is unlayered, so it beats every
  Tailwind utility on a heading: a slide's headline is `text-white` on the element itself, a banner's is white by
  inheritance from its wrapper. `color: var(--ink)` made both ink on a dark scrim, and `color: inherit` only repaired the
  banner (a slide's wrapper sets no colour, so inheriting gives ink). The rule sets weight and tracking and nothing
  else. Core's own heading colour lives in the `global.scss` this theme replaces, so there is nothing to restate.
  The change moved exactly five headings across 18 routes and the gallery (the slide headlines, ink to white). A
  before-and-after diff cannot show a bug that is on both sides: `inherit` diffed as no change and was still wrong.
- **The rule label needs a block parent.** In a flex row (the stack's title next to its "view all" link) its two lines
  collapse and the title is pushed off-centre by the empty one. The stack's row header is dissolved the way the products
  shelf's is.
- **Reach a widget with no hook by structure, and only its own children.** `featured_blogs` had no class to style
  (FINDINGS #59, fixed: it has `evershop-featured-blogs__*` now), so its headline was `.featured-blogs > h2`; the post
  titles below are `h2` too and a descendant selector restyled them. An extension's widget without hooks needs the same
  care.

- **On a phone the description came before the title and the price (fixed 2026-10-06).** `layouts.json` puts the description under the gallery, in the left column, and core stacks the left column before the right one, so on a phone two paragraphs sat between the photograph and the price. Below 768px the left column stops being a box (`display: contents`) and `order` puts the photograph first, the buy box second and the description last. A sort order cannot do this: it orders blocks inside one column. The desktop page is unchanged, pixel for pixel.

- **A key `SlideInput` does not define takes the whole page down.** Slide settings are
  GraphQL variables: one extra key (`imageAlt`, in 0.1.0) fails variable coercion, the page
  query returns no data and `HeadTags` crashes. A 500 on a fresh install that the lab never
  showed. `scripts/validate-widgets.mjs` is the check (FINDINGS #55).
- **A slideshow with `arrows: false` still showed arrows.** `arrowsStyle` won over the legacy boolean
  (FINDINGS #51). Core now hides a control when either field says so; set both to be unambiguous.
- **`display: contents` is how a widget's header row is dissolved** so its link can
  move below the grid with `order`. It only works because the row has no styling of
  its own.
- **The slideshow's `<style>` loads after every stylesheet.** The dots are restyled
  with one extra class of specificity, not by order.
- **A mock thumbnail at `/assets/…` is a 404 in the lab**; the lab serves a theme's
  `public/` at the URL root and reaches `/assets/` only through the image processor.
- **A route the store never recorded needs `base`** in the lab's alias file (CMS
  pages, `/products`), or it answers 404.
- **Sizing a bare `h1` retypes pages the theme never opened.** Titles are sized on
  `.category__name` and `.product__single__name`, not on the element.
