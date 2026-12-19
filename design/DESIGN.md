# DESIGN.md — Vikky Doch

Mobile-first shop of a Ukrainian clothing brand with its own atelier (Kropyvnytskyi).
Audience: women 30–50, mostly on phones, short visits. Design at 390px, then stretch to laptop.
Reference for space, rhythm and square buttons: creatore.ua (see `creatore-DESIGN.md`). The palette and the embroidery thread are Vikky's own.

## Principles

1. **The thread is the one memorable thing.** An embroidered "Vikky Doch" intro, a spool that rolls down the screen edge as you scroll, stitches joining items to prices, and a knot under the Instagram button at the end. Everything else stays quiet.
2. **Photography leads.** Mannequin looks and atelier photos are large and edge to edge. Text sits beside or under them, never on busy parts.
3. **Three steps to buy.** Look → cart → checkout. No registration. Every action has one obvious button.
4. **Readable for 30–50.** Body text is at least 16px. Buttons are at least 48px high and full-width on mobile. Contrast is AA or better.
5. **Calm motion.** No fade-up on every section. Motion either answers a tap (opening a look, adding to cart) or belongs to the thread.

## Color

| Token | Hex | Use |
|---|---|---|
| chocolate | `#3B2418` | primary buttons, headings, thread, footer, hero overlay base |
| rose | `#B98A84` | the only accent: "новинка" tags, hotspots on looks, active states |
| powder | `#E3CDB8` | borders, dividers, input outlines |
| milk | `#F1E6DA` | second background, cards, label bars |
| cream | `#FAF6F1` | page background |
| ink | `#2A1B14` | body text |

No pure black or pure white surfaces. Text on chocolate is cream `#FAF6F1`. Hero overlay is `rgba(59,36,24,.45)`.
Rose is never used for body text, because it is too low-contrast on cream. It is fine for tags and the hotspot fill.

## Typography

- **Playfair Display** for headings, in sentence case at weights 500 and 600. It is not set in all caps.
- **Inter** for body, buttons and UI, at weights 400, 500 and 600.
- Scale (mobile → desktop):
  - H1: 34 → 56px, line-height 1.1
  - H2: 28 → 40px, line-height 1.15
  - H3: 20 → 24px
  - Body: 16 → 17px, line-height 1.6
  - Small: 14px, used only for meta text
- Line length is 60ch at most.

## Shape, space, elevation

- Radius 2px on buttons, inputs and cards. Photos have no radius at all.
- No shadows. Separation comes from color (cream vs milk) and powder 1px borders.
- Spacing scale is 4, 8, 12, 16, 24, 32, 48, 64, 96.
  - Section padding: 64px on mobile, 96px on desktop.
  - Side gutters: 20px on mobile.
  - Container: 1200px.
- Touch targets are 48px minimum.

## Components

- **Header**: transparent over the hero, cream with a powder bottom border after scroll. It holds the wordmark "Vikky Doch" (Playfair), the cart icon with a count, and the burger. On desktop the nav sits inline.
- **Hero**: a full-viewport background video, muted and looping, with a poster image under a chocolate overlay. The title, one line of subtitle, a primary "Дивитись образи" button and a text link "Забронювати примірку" are centered.
- **Buttons**:
  - primary: chocolate background, cream text;
  - secondary: 1px chocolate border on transparent;
  - on dark: cream background, chocolate text.
  - All are 52px high and full-width on mobile, in sentence case.
- **Look category tile**: a portrait photo (4:5) with a milk label bar at the bottom of the image showing the category name in Playfair.
- **Look card**: a mannequin photo with the look name and the total price.
- **Hotspot**: a 28px rose dot with a cream ring, sitting on a 48px hit area. Tapping it shows a small milk popover with the item name and price, joined to the dot by a short stitched line.
- **Look item row**:
  - item thumbnail, name and price;
  - size chips XS–XL, each 48px, with the selected one in chocolate;
  - "немає в наявності" shown in muted text, and the row is excluded from the look total.
- **Look total bar**: sticky above the bottom contact bar. It shows the total, the bundle discount line ("−5% за весь образ") and the primary button "Додати весь образ у кошик".
- **Bottom contact bar** (mobile, always visible): Instagram, Telegram and Зателефонувати as three equal 56px buttons on cream with a powder top border.
- **Steps** ("Як купити"): three real steps with large Playfair numerals in powder.

## Pages

1. Home:
   - Hero
   - Образи (5 category tiles)
   - Як купити (3 steps)
   - Окремі речі (horizontal scroll)
   - Ательє: пошиття й підгонка ("Підігнати під мене")
   - Курси крою
   - Розміри teaser
   - FAQ
   - Contacts with the thread knot under "Написати нам в Instagram"
   - Footer
2. Образи: a category grid, then a category page with a grid of look cards.
3. Look page: a fullscreen-able photo with hotspots, the item list with sizes, the total bar and "Підігнати під мене".
4. Cart, then Checkout. Checkout is a stub for now.
5. Booking a fitting: choose items and a time. This is a stub for now.
6. Size guide: a size table plus how to measure bust, waist and hips.

## Motion

- **Intro**: on a cream screen the thread embroiders "Vikky Doch" stitch by stitch in 1–1.5s. It plays once per visit and has a "Пропустити" button.
- **Spool**: fixed at the right edge. It moves down and rotates with scroll progress, using transform only, and the thread trails behind it outside the text column.
- **Look page**: stitches draw from each hotspot to its popover when tapped.
- **Footer**: the thread underlines the Instagram button and ties a knot when it comes into view.
- **Reduced motion**: there is no intro, the thread is static, and video is replaced by the poster.
