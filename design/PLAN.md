# Vikky Doch: implementation plan (2026-12-13)

Source of truth: Stitch project "Vikky Doch — mobile shop" (the user-flow map) and the user's reference images in `public/images/looks/marta.jpg` and `public/images/sizes/how-to-measure.jpg`.
Rules: plan, then docs (Context7 or official docs plus modern-web-guidance), then code. Motion is used only where it answers a tap. No new UI library: native `<dialog>`, radio inputs and `<details>` cover what we need and keep Lighthouse high.

## 0. Foundation
- `theme.ts`: chocolate palette, with the old token names kept so untouched pages still compile.
  - chocolate `#3B2418`, rose `#B98A84`, powder `#E3CDB8`, milk `#F1E6DA`, cream `#FAF6F1`, ink `#2A1B14`.
  - No pure black or white.
- Fonts: Playfair Display replaces Cormorant (`next/font`), Inter stays. Body text at least 16px; buttons 52px tall, radius 2px; no shadows.
- `GlobalStyles`: cream background and the new tokens.

## 1. Shell (every page)
- Header: burger on the left, "Vikky Doch" wordmark in the middle, cart with a count on the right. Over the hero on Home it is transparent; on other pages it is cream with a powder border.
- Menu sheet: a native `<dialog>` opened with `showModal()` and full-screen cream.
  - Links: Головна, Каталог, Образи, Прайс, Розмірна сітка, Контакти. The current page gets a rose dot.
  - Below the links: address, hours, and buttons for Instagram, Telegram and Зателефонувати.
- Bottom contact bar (mobile): three equal 56px buttons for Instagram, Telegram and Зателефонувати. It is hidden on Home over the hero, and hidden on look and cart pages, which have their own sticky bars.
- Cart store: React context plus `localStorage`, no backend.
  - Each line holds `{ productSlug, size, qty, lookSlug? }`.
  - A look's −5% applies only when every in-stock item of that look is in the cart.

## 2. Home `/`
- Full-screen photo (the LCP element, `priority`), with an optional muted loop video once the user supplies one. The video is off for reduced motion and Save-Data.
- Content: title, one sentence, a "Перейти в каталог" button and a "Дивитись образи" link. The old home sections leave the home page.

## 3. Каталог
- `/catalog`: tabs Жінкам / Чоловікам / Дітям, then a list of that section's categories with a thumbnail and the model count.
  - The tabs are links: `/catalog?for=` is avoided and `/catalog/[section]` is used, so every state has its own URL.
- `/catalog/[section]/[category]`: breadcrumb, count, a 2-column grid with "новинка" tags and a muted "Немає в наявності" state.
- `/catalog/.../[slug]`: gallery, name, price, size chips (radio group, 48px) with a "Розмірна сітка" link, then "Додати в кошик", "Підігнати під мене" (Telegram with a prefilled message), details in `<details>`, and "Цей товар в образі …".

## 4. Образи
- `app/data/looks.ts` defines each look:
  - its category, photo, and bundle discount;
  - its items: product ref, callout dot `{x, y}` in %, label side.
- `/looks`: category tiles at 4:5 with a milk label bar (Класичні, Повсякденні, Святкові, Вечірні сукні, …).
- `/looks/[category]`: look cards showing photo, name, item count, total and −5%.
- `/looks/[category]/[slug]`:
  - Photo of the mannequin with SVG callouts: a dot on the garment, a curved hairline, and an underlined name and price.
  - Tapping a callout scrolls to its item row and highlights it.
  - Item rows with size chips; an out-of-stock item is muted and excluded from the total.
  - A sticky bar with the total and −5%, "Додати весь образ у кошик" and "Підігнати під мене".

## 5. Кошик `/cart`
- Look groups with their discount line, single items, quantity steppers, and remove.
- "Оформити замовлення" is a stub that opens Telegram with the order text. "Забронювати примірку" is also a stub, via Telegram.

## 6. Довідкові
- `/sizes`: tabs Жінкам / Чоловікам / Дітям, the size table, then the "Як зняти мірки" photo and "Не знаю свій розмір — написати нам".
- `/prices`: restyled to the new tokens, with tabs Пошиття / Ремонт і підгонка.
- `/contacts`: new page with address, route link, hours, phones, map link, and the three buttons.

## 7. Intro (embroidered logo)
- Plays once per session over a cream screen, with a "Пропустити" button.
- It needs real footage of the logo being embroidered (≈1.5s, 200–300 KB). Until that file exists in `public/video/intro.*`, the intro does not show.
- No SVG dashes.
- Reduced motion means no intro.

## Out of scope now
- Payments, order backend, Telegram bot.
- 360° turntable: needs the photo frames.
- Real product data: still the prototype `products.ts`, extended.
