# DESIGN.md — reference: creatore.ua

> Reference style extracted from **https://creatore.ua/** (home page, UA) to guide a restyle of the vikky site.
> Capture: Firecrawl scrape, 2026-12-12, desktop 1920px full-page screenshot (1920×5889), page markdown, branding, image list, and the site's compiled stylesheet (`/media/com_jchoptimize/cache/css/edea45…css`).
> Not captured: mobile layout, hover/animation states (beyond CSS transitions), the inner catalog pages, the modals' visuals.
>
> Legend: **[E]** extracted from CSS/branding · **[V]** visual estimate from the screenshot · **[P]** proposal for vikky.

Reference screenshot (local, not committed): `/private/tmp/claude-502/s/788000718215/scratchpad/creatore/shots/full.png`

---

## 1. Character

Quiet, monochrome, “menswear atelier” luxury. Almost no color: **black, white, and photography do all the work**. Flat, square, no shadows, no radii. Section titles are short, centered, uppercase, light weight. Content is sparse and centered; large photos alternate with white text blocks. Low energy: little motion besides sliders and 0.2s hover fades.

Key moves to borrow:
1. Full-bleed dark photo hero with a transparent header on top.
2. Centered uppercase section titles (thin, ~30px), lots of white around them.
3. Square black buttons with white text (on light) / white with black text (on dark).
4. Catalog grid of cut-out product photos on white with a translucent grey label bar across the middle.
5. 50/50 split: text column + full-height photo slider (Fabrics, Gift certificate).
6. Huge thin numerals (1, 2, 3) in “How it works”.
7. A row of partner/fabric logos (Loro Piana, Zegna…) as a trust strip.
8. Prices as a single row of uppercase item names with underline + “від N грн.”.

## 2. Color tokens

| Role | Value | Source |
|---|---|---|
| Text / primary / buttons | `#000000` | [E] branding + CSS (24 uses of `#000`) |
| Background | `#FFFFFF` | [E] |
| Overlay on photos (hero darkening, catalog label) | `rgba(0,0,0,.3)`–`rgba(0,0,0,.6)`; label bar looks ≈ `rgba(0,0,0,.5)` | [E] values present in CSS, mapping [V] |
| Light overlay | `rgba(255,255,255,.5–.7)` | [E] |
| Contacts band background | mid grey ≈ `#888` (likely a darkened map that failed to load in capture) | [V], unresolved |
| Footer bar | `#000` | [V] |
| Hairlines / borders | `#ccc` / `#ddd` / `#dee2e6` (Bootstrap) | [E] |
| Error | `#d10404` | [E] |

There is **no accent color**. Contrast comes from photo vs white.

## 3. Typography

- Family: **Montserrat** for everything (headings, body, nav, buttons). [E]
- Section titles: uppercase, regular/light weight (~400), ≈ 30–32px on 1920px, centered, no extra letter-spacing visible. [V]
- Hero H1: uppercase, ≈ 36–40px, white, 2 lines, centered. [V] (branding reports 38.4px = `2vw` at 1920 [E])
- Nav / small caps labels: uppercase ≈ 14–15px. CSS uses viewport-based `.88vw` (≈17px @1920) for some text. [E]
- Body: ≈ 15–16px, line-height 1.3–1.5, justified in the “What we do” paragraph with **bold phrases** for key benefits. [E line-heights] [V size]
- Step numbers: thin Montserrat ≈ 110–130px, black. [V]
- Weights present: 400, 700, 900. [E]

## 4. Spacing, layout, shape

- Grid: Bootstrap container-fluid; content rows at ~90% width (`max-width: 90%`). [E]
- Section vertical rhythm: ≈ 80–100px between sections, ≈ 40–50px from title to content. [V]
- Narrow text column for intro paragraphs (~700px). [V]
- **Border radius: 0 everywhere** (one exception: the outlined “Показати на мапі” pill). [E/V]
- **Shadows: none.** [E]
- Transitions: `.2s ease-out` (hover), `background .3s`. [E]

## 5. Components

**Header** — transparent over the hero; logo (wordmark + “PERSONALLY TAILORED MENSWEAR”) left, uppercase nav center-left, messenger icons (WhatsApp/Telegram/Viber) + phone + language switch right. White text. [V]

**Hero slider** — 5 full-viewport photo slides with darkening overlay, centered uppercase title, 1–2 lines of subtitle, one white square CTA (“Замовити дзвінок”), arrows at the edges, dot pagination at bottom. [V]

**Buttons**
- Primary on light: bg `#000`, text `#fff`, radius 0, padding ≈ `10px 18px`, 14–15px sentence-case text. [E/V]
- Primary on dark: bg `#fff`, text `#000`. [E/V]
- Outline (footer): 1px white border, transparent. [V]

**Benefits grid** (“Що ми робимо”) — 3×2 line-art illustrations (black ink sketches) with one-line captions under each. [V]

**How it works** — 3 equal photo cards; below each a giant thin numeral at left, uppercase step title + small text at right; CTA only under step 1. [V]

**Catalog tiles** — 4×2 grid, cut-out garments on white/near-white, label as a translucent dark bar spanning ~70% width over the middle of the image, uppercase white text. Whole tile is a link. [V]

**Split section** (Fabrics, Certificate) — left half: centered uppercase title, text, numbered list, black CTA; right half: full-bleed image (slider with dots/arrows for Fabrics). [V]

**Logo strip** — 8 fabric-house logos in one row, grey/black, evenly spaced, full width. [V]

**Price row** — 5 columns: uppercase item name with a thin underline, “від 30 900 грн.” below; note line + centered CTA. [V]

**Contacts band** — centered stack: phone (large), social icons, address, outline “show map” button, parking note, hours, email, CTA. [V]

**Footer bar** — black, logo left, phone + icons center, outline CTA right; floating round WhatsApp button and “scroll to top” at bottom right. [V]

## 6. Section order (home)

1. Header + hero slider
2. Що ми робимо (intro + 6 benefits)
3. Як це працює (3 steps)
4. Каталог (8 tiles)
5. Тканини (split with slider) + logo strip
6. Скільки це коштує (price row)
7. Подарунковий сертифікат (split)
8. Contacts band
9. Footer bar

## 7. Imagery

- Hero: moody, warm-lit interior photography, darkened. `images/promo/2–5.jpg`
- Process: real atelier moments (laptop booking, fabric book on table, finished suit). `images/how_it_work/1–4.jpg`
- Catalog: studio cut-outs on mannequins, white background. `images/categories/*`
- Fabrics: close-ups of swatches and hands. `images/fabric/slider/1–5.jpg`, logos `images/fabric/logo/fabric-1–8.jpg`
- Benefits: black line-art icons. `images/advantages/advantages-1–6.png`

These are creatore's assets: **reference only, do not copy into vikky**. Use vikky's own photos in the same roles.

## 8. Mapping to vikky (Next 16 + styled-components + motion) [P]

vikky now uses a chocolate/beige palette, Cormorant + Inter and rounded cards. To move toward the creatore look:

- `theme.colors`: primary → `#000`/`#111`, backgrounds → `#fff` and one off-white (`#F7F7F5`) for alternation; keep one dark overlay token `rgba(0,0,0,.45)`. Decide whether to keep a single warm accent from the current brand (e.g. `#B5835A`) for tiny details only, or drop it.
- Fonts: Montserrat (via `next/font/google`, `subsets: ["latin","cyrillic"]`) for all text; optional: keep Cormorant only for the logo.
- `borderRadius` → `0` for cards, buttons, images; `shadows` → none.
- Section title component: uppercase, 400 weight, `clamp(1.5rem, 1.2rem + 1.2vw, 2rem)`, centered.
- Buttons: square black/white variants + outline.
- Reuse existing sections in the new style: Hero → full-bleed slider; Services → catalog tile grid with label bar; Prices → single price row; add “How it works” with large numerals.
- Motion: keep it calm — fade/slide-up on enter (~0.4–0.6s), crossfade hero slides, 0.2s hover on tiles (label bar darkens / image scale 1.03). Respect `prefers-reduced-motion`.

## 9. Open questions

- Mobile layout of creatore was not captured.
- The grey contacts band is probably a dimmed Google Map; exact color unknown.
- Hover states of catalog tiles and nav not inspected.

## 10. Mobile (390px), inspected 2026-12-13 in a browser

- **Top bar**: thin black strip fixed at the very top: phone + WhatsApp/Telegram/Viber icons, centred. Header (logo + burger) sits under it over the hero.
- **Section titles**: centred, uppercase, Montserrat 400, ≈ 24px, ≈ 48px space above and ≈ 32px below.
- **Body text**: 14px/21px, justified, key phrases bold. (vikky keeps 16px.)
- **Buttons**: solid black, square, 16.8px, padding 12px 23px, centred and content-wide on pages; full-width in the product sheet. On dark: white with black text. Secondary: white pill outline ("Показати на мапі").
- **Catalog tiles (home)**: one per row, cut-out garment on white, a dark translucent bar (≈ 70% width, ≈ 64px high) across the middle with uppercase white label.
- **Category page**: intro paragraph, centred "Показати фільтр" black button, then one product per row: photo full width on light grey (#E9E9E9-ish studio), under it bold name, "Матеріал: …", price, and a centred underlined "Докладніше" link.
- **Product sheet** (modal): centred uppercase title (≈ 26px), photo, short description, bullet list of promises, spec lines with bold keys (Колекція, Колір, Матеріал…), "Ціна: N грн.", full-width black button "Записатися на примірку". Close × top right.
- **How it works**: photo, then a giant thin numeral (≈ 110px, weight 200) left of an uppercase step title and small text; button under step 1.
- **Prices**: uppercase item names with a thin underline, "від N грн." under each, wrapped 3 + 2.
- **Contacts**: dark photo band, everything centred and white: phone large, icons, address, outline pill button, hours, white CTA.
- **Footer**: black, logo, phone, icons, CTA, small credit.
- Floating round messenger button bottom-right and a round black "to top" button above it.
