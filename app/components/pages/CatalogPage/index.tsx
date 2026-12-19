"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { PageFrame, PageTitle, Lede } from "@/app/components/ui";
import { TELEGRAM_CHAT_URL } from "@/app/lib/socialLinks";
import {
  BUY_MODES,
  setBuyMode,
  useBuyMode,
  type BuyMode,
} from "@/app/lib/buyMode";
import {
  sections,
  getCategoriesIn,
  products,
  formatPrice,
  productHref,
  stockSizes,
  sizeLabel,
  SIZES,
  type Section,
  type Category,
  type Product,
} from "@/app/data/products";
import Crumbs from "./Crumbs";
import FilterSheet from "./FilterSheet";

/*
 * Catalogue: one grid of all the section's pieces, after the user's
 * reference. Categories stay real URLs but live in a «Категорія» filter;
 * the filters sit in one light row and open bottom sheets.
 */

const LEDE: Record<BuyMode, string> = {
  all: "Є готові речі в наявності. Будь-яку модель пошиємо у вашому розмірі й кольорі.",
  ready: "Речі, які вже пошиті й чекають на вас.",
  custom: "Оберіть модель, і ми пошиємо її по вашій фігурі, за вашими мірками.",
};

const pieces = (n: number) => {
  const d = n % 10;
  const dd = n % 100;
  if (d === 1 && dd !== 11) return `${n} річ`;
  if (d >= 2 && d <= 4 && (dd < 12 || dd > 14)) return `${n} речі`;
  return `${n} речей`;
};

/* ── Filters model ── */

type Sort = "rec" | "new" | "cheap" | "dear";

const SORTS: { value: Sort; label: string }[] = [
  { value: "rec", label: "Рекомендовані" },
  { value: "new", label: "Спочатку новинки" },
  { value: "cheap", label: "Спочатку дешевші" },
  { value: "dear", label: "Спочатку дорожчі" },
];

const PRICES = [
  { value: "1", label: "До 1 000 грн", min: 0, max: 999 },
  { value: "2", label: "1 000 – 3 000 грн", min: 1000, max: 3000 },
  { value: "3", label: "3 000 – 5 000 грн", min: 3001, max: 5000 },
  { value: "4", label: "Від 5 000 грн", min: 5001, max: Infinity },
];

type Sheet =
  | "all"
  | "section"
  | "category"
  | "mode"
  | "size"
  | "color"
  | "price"
  | "sort"
  | null;

/* ── Filter bar: one light row, after the reference ──
   Desktop: a small button per filter, count and sort on the right.
   Phone: just «Фільтри» and «Сортування»; all filters share one sheet. */

const Bar = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.lg};
  padding-bottom: ${theme.spacing.md};
  border-bottom: 1px solid ${theme.colors.brand.powder};

  [data-wide] {
    display: none;
  }

  [data-count] {
    display: none;
    margin-left: auto;
    color: ${theme.colors.text.secondary};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    > button {
      flex: 1;
      justify-content: center;
    }
  }

  @media (min-width: ${theme.breakpoints.md}) {
    [data-wide],
    [data-count] {
      display: inline-flex;
    }

    [data-narrow] {
      display: none;
    }
  }
`;

const BarButton = styled.button<{ $on?: boolean }>`
  position: relative;
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 40px;
  padding: 0 ${theme.spacing.sm} 0 12px;
  font: inherit;
  font-size: 0.9375rem;
  white-space: nowrap;
  color: ${theme.colors.brand.chocolate};
  background: none;
  border: 1px solid
    ${({ $on }) => ($on ? theme.colors.brand.chocolate : theme.colors.brand.powder)};
  cursor: pointer;
  transition: border-color ${theme.transitions.fast};

  /* 40px to the eye, 48px to the finger. */
  &::before {
    content: "";
    position: absolute;
    inset: -4px 0;
  }

  &:hover {
    border-color: ${theme.colors.brand.chocolate};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.brand.chocolate};
    outline-offset: 2px;
  }

  svg {
    flex: none;
    opacity: 0.8;
  }

  b {
    display: grid;
    place-items: center;
    min-width: 18px;
    height: 18px;
    padding: 0 5px;
    font-size: 0.75rem;
    font-weight: 600;
    color: ${theme.colors.brand.cream};
    background-color: ${theme.colors.brand.chocolate};
    border-radius: 999px;
  }
`;

/* Thin 16px line icons, in the spirit of the reference. */
const Icon = ({ d }: { d: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ICONS = {
  category: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  person: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.6-7 8-7s8 3 8 7",
  mode: "M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10",
  size: "M3 8h18v8H3zM7 8v3M11 8v4M15 8v3M19 8v4",
  color:
    "M12 3a9 9 0 100 18c1 0 1.5-.8 1.5-1.6 0-1.3-1-1.4-1-2.6 0-1 .8-1.8 1.8-1.8H17a4 4 0 004-4c0-4.4-4-8-9-8zM7.5 11.5h.01M10 7.5h.01M15 7.5h.01",
  price: "M20 12l-8 8-9-9V3h8zM7.5 7.5h.01",
  sort: "M7 4v16M4 7l3-3 3 3M17 20V4M14 17l3 3 3-3",
  filter: "M4 6h16M7 12h10M10 18h4",
};

const Chevron = () => <Icon d="M6 9l6 6 6-6" />;

/* Section headings inside the shared «Фільтри» sheet. */
const SheetSection = styled.section`
  & + & {
    margin-top: ${theme.spacing.xl};
  }

  h3 {
    margin: 0 0 ${theme.spacing.sm};
    font-size: 0.9375rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-align: left;
    text-transform: uppercase;
    color: ${theme.colors.brand.chocolate};
  }
`;

const CatLinks = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.sm};

  a {
    display: inline-flex;
    align-items: center;
    min-height: ${theme.touch.min};
    padding: 0 ${theme.spacing.md};
    color: ${theme.colors.brand.chocolate};
    border: 1px solid ${theme.colors.brand.powder};
  }

  a[aria-current="page"] {
    color: ${theme.colors.brand.cream};
    background-color: ${theme.colors.brand.chocolate};
    border-color: ${theme.colors.brand.chocolate};
  }
`;

/* ── Sheet contents: native radios and checkboxes in brand colours ── */

const Options = styled.fieldset`
  margin: 0;
  padding: 0;
  border: 0;

  legend {
    margin-bottom: ${theme.spacing.sm};
    padding: 0;
    color: ${theme.colors.text.secondary};
  }

  label {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.md};
    min-height: 52px;
    border-bottom: 1px solid ${theme.colors.brand.powder};
    cursor: pointer;
  }

  input {
    flex: none;
    width: 20px;
    height: 20px;
    margin: 0;
    accent-color: ${theme.colors.brand.chocolate};
  }

  small {
    display: block;
    font-size: 0.9375rem;
    color: ${theme.colors.text.secondary};
  }

  i {
    flex: none;
    width: 22px;
    height: 22px;
    border: 1px solid ${theme.colors.brand.powder};
    border-radius: 50%;
  }
`;

const SizeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: ${theme.spacing.sm};

  label {
    position: relative;
    display: grid;
    place-items: center;
    min-height: ${theme.touch.min};
    color: ${theme.colors.brand.chocolate};
    border: 1px solid ${theme.colors.brand.powder};
    cursor: pointer;
  }

  input {
    position: absolute;
    inset: 0;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  label:has(input:checked) {
    color: ${theme.colors.brand.cream};
    background-color: ${theme.colors.brand.chocolate};
    border-color: ${theme.colors.brand.chocolate};
  }

  label:has(input:focus-visible) {
    outline: 2px solid ${theme.colors.brand.chocolate};
    outline-offset: 2px;
  }
`;

const Hint = styled.p`
  margin: ${theme.spacing.md} 0 0;
  color: ${theme.colors.text.secondary};

  a {
    color: ${theme.colors.brand.chocolate};
    text-decoration: underline;
    text-decoration-color: ${theme.colors.brand.rose};
    text-underline-offset: 4px;
  }
`;

/* ── Product grid and card ── */

const Count = styled.p`
  margin: ${theme.spacing.md} 0 0;
  color: ${theme.colors.text.secondary};

  @media (min-width: ${theme.breakpoints.md}) {
    display: none;
  }
`;

const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${theme.spacing.xl} ${theme.spacing.sm};
  margin-top: ${theme.spacing.md};

  @media (min-width: ${theme.breakpoints.md}) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${theme.spacing["2xl"]} ${theme.spacing.lg};
  }

  @media (min-width: ${theme.breakpoints.lg}) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

const Card = styled(Link)`
  display: flex;
  flex-direction: column;
  height: 100%;
  color: ${theme.colors.text.primary};

  &:hover {
    color: ${theme.colors.text.primary};
  }

  &:hover img {
    scale: 1.03;
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.brand.chocolate};
    outline-offset: 4px;
  }
`;

const Photo = styled.div`
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background-color: ${theme.colors.brand.milk};

  img {
    object-fit: cover;
    transition: scale 400ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  @media (prefers-reduced-motion: reduce) {
    img {
      transition: none;
    }
  }
`;

const Tag = styled.span`
  position: absolute;
  top: ${theme.spacing.sm};
  left: ${theme.spacing.sm};
  padding: 2px ${theme.spacing.sm};
  font-size: 0.8125rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${theme.colors.brand.chocolate};
  background-color: ${theme.colors.brand.cream};
`;

const Swatches = styled.ul`
  display: flex;
  gap: 6px;
  margin-top: ${theme.spacing.sm};

  li {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px rgba(42, 27, 20, 0.2);
  }
`;

const Meta = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  padding-top: ${theme.spacing.xs};

  h2 {
    margin: 0;
    font-size: 1rem;
    font-weight: 600;
    line-height: 1.35;
    letter-spacing: 0;
    text-align: left;
    text-transform: none;
  }

  > span {
    color: ${theme.colors.text.secondary};
  }
`;

const PriceRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${theme.spacing.xs} ${theme.spacing.sm};
  margin-top: auto;
  padding-top: ${theme.spacing.sm};

  strong {
    padding: 2px ${theme.spacing.sm};
    font-weight: 600;
    color: ${theme.colors.brand.chocolate};
    border: 1px solid ${theme.colors.brand.chocolate};
  }
`;

const Avail = styled.span<{ $ready: boolean }>`
  display: block;
  margin-top: ${theme.spacing.xs};
  font-size: 0.9375rem;
  line-height: 1.35;
  color: ${({ $ready }) =>
    $ready ? theme.colors.brand.chocolate : theme.colors.text.secondary};
`;

/** One honest line: when she gets it, in the chosen mode and size. */
function availability(p: Product, mode: BuyMode, mySizes: string[]) {
  if (mode === "custom")
    return { ready: false, text: `Пошиємо по фігурі за ${p.leadTime}` };
  const have = stockSizes(p);
  if (p.oneSize)
    return have.length
      ? { ready: true, text: "Є в наявності" }
      : { ready: false, text: `Пошиємо за ${p.leadTime}` };
  const mine = mySizes.filter((s) => have.includes(s));
  if (mySizes.length && mine.length)
    return { ready: true, text: `${mine.join(", ")} є в наявності` };
  if (mySizes.length)
    return {
      ready: false,
      text: `${mySizes.join(", ")} пошиємо за ${p.leadTime}`,
    };
  if (have.length)
    return { ready: true, text: `Є: ${have.map(sizeLabel).join(", ")}` };
  return { ready: false, text: `Пошиємо за ${p.leadTime}` };
}

function ProductCard({
  p,
  priority,
  mode,
  mySizes,
}: {
  p: Product;
  priority: boolean;
  mode: BuyMode;
  mySizes: string[];
}) {
  const v = p.variants[0];
  const a = availability(p, mode, mySizes);
  const colour =
    p.variants.length === 1 ? v.name : `${p.variants.length} кольори`;
  return (
    <Card href={productHref(p)}>
      <Photo>
        <Image
          src={v.images[0]}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1024px) 280px, (min-width: 768px) 33vw, 50vw"
        />
        {p.isNew && <Tag>Новинка</Tag>}
      </Photo>
      <Swatches aria-hidden="true">
        {p.variants.map((x) => (
          <li key={x.id} style={{ backgroundColor: x.hex }} />
        ))}
      </Swatches>
      <Meta>
        <h2>{p.name}</h2>
        <span>{colour}</span>
        <Avail $ready={a.ready}>{a.text}</Avail>
        <PriceRow>
          <strong>{formatPrice(p.price)}</strong>
        </PriceRow>
      </Meta>
    </Card>
  );
}

const Empty = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${theme.spacing.lg};
  margin-top: ${theme.spacing.xl};
  color: ${theme.colors.text.secondary};

  a,
  button {
    min-height: ${theme.touch.control};
    display: inline-flex;
    align-items: center;
    padding: 0 ${theme.spacing.xl};
    font: inherit;
    font-weight: 500;
    color: ${theme.colors.brand.cream};
    background-color: ${theme.colors.brand.chocolate};
    cursor: pointer;
  }
`;

/* ── Page ── */

function CatalogBrowser({
  section,
  category,
}: {
  section: Section;
  category?: Category;
}) {
  const mode = useBuyMode();
  const [sheet, setSheet] = useState<Sheet>(null);
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [price, setPrice] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("rec");

  const inSection = useMemo(
    () => products.filter((p) => p.section === section.slug),
    [section.slug],
  );
  /* Only categories that have something to show. */
  const cats = getCategoriesIn(section.slug).filter((c) =>
    inSection.some((p) => p.category === c.slug),
  );
  const base = category
    ? inSection.filter((p) => p.category === category.slug)
    : inSection;
  const colourNames = [
    ...new Set(base.flatMap((p) => p.variants.map((v) => v.name))),
  ];
  const hexOf = (name: string) =>
    base.flatMap((p) => p.variants).find((v) => v.name === name)?.hex;

  /* «Мій розмір» filters strictly only «в наявності»; otherwise every size can
     be sewn, so it reorders (what she can get now first) and relabels. */
  const mySizes = mode === "custom" ? [] : sizes;
  const fits = (p: Product) =>
    p.oneSize || mySizes.some((s) => stockSizes(p).includes(s));

  let list = base.filter((p) => {
    if (mode === "ready" && stockSizes(p).length === 0) return false;
    if (mode === "ready" && mySizes.length && !fits(p)) return false;
    if (colors.length && !p.variants.some((v) => colors.includes(v.name)))
      return false;
    const r = PRICES.find((x) => x.value === price);
    if (r && (p.price < r.min || p.price > r.max)) return false;
    return true;
  });
  list = [...list].sort((a, b) => {
    if (sort === "cheap") return a.price - b.price;
    if (sort === "dear") return b.price - a.price;
    if (sort === "new") return Number(!!b.isNew) - Number(!!a.isNew);
    if (mySizes.length) return Number(fits(b)) - Number(fits(a));
    return 0;
  });

  const show = `Показати ${pieces(list.length)}`;
  const modeLabel = BUY_MODES.find((m) => m.value === mode)!.label;
  const sortLabel = SORTS.find((s) => s.value === sort)!.label;
  const toggle = (arr: string[], v: string) =>
    arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
  const showSize = mode !== "custom";
  const showColor = colourNames.length > 1;
  /* How many filters are on, for the phone's «Фільтри» badge. */
  const active =
    (category ? 1 : 0) +
    (mode !== "all" ? 1 : 0) +
    (showSize && sizes.length ? 1 : 0) +
    (colors.length ? 1 : 0) +
    (price !== null ? 1 : 0);
  const resetAll = () => {
    setBuyMode("all");
    setSizes([]);
    setColors([]);
    setPrice(null);
  };
  const close = () => setSheet(null);

  /* ── Sheet bodies, shared by the single sheets and «Фільтри» ── */

  const sectionBody = (
    <CatLinks>
      {sections.map((x) => (
        <li key={x.slug}>
          <Link
            href={`/catalog/${x.slug}`}
            aria-current={x.slug === section.slug ? "page" : undefined}
            scroll={false}
            onClick={close}
          >
            {x.name}
          </Link>
        </li>
      ))}
    </CatLinks>
  );

  const catBody = (
    <CatLinks>
      <li>
        <Link
          href={`/catalog/${section.slug}`}
          aria-current={!category ? "page" : undefined}
          scroll={false}
          onClick={close}
        >
          Усі
        </Link>
      </li>
      {cats.map((c) => (
        <li key={c.slug}>
          <Link
            href={`/catalog/${section.slug}/${c.slug}`}
            aria-current={c.slug === category?.slug ? "page" : undefined}
            scroll={false}
            onClick={close}
          >
            {c.name}
          </Link>
        </li>
      ))}
    </CatLinks>
  );

  const modeBody = (k: string) => (
    <Options>
      <legend className="sr-only">Наявність</legend>
      {BUY_MODES.map((m) => (
        <label key={m.value}>
          <input
            type="radio"
            name={`mode-${k}`}
            checked={mode === m.value}
            onChange={() => setBuyMode(m.value)}
          />
          <span>
            {m.label}
            <small>
              {m.value === "all"
                ? "Готові речі й ті, що пошиємо"
                : m.value === "ready"
                  ? "Ваш розмір уже пошитий, надішлемо одразу"
                  : "Пошиємо за вашими мірками"}
            </small>
          </span>
        </label>
      ))}
    </Options>
  );

  const sizeBody = (
    <>
      <SizeGrid role="group" aria-label="Розміри">
        {SIZES.map((s) => (
          <label key={s}>
            <input
              type="checkbox"
              checked={sizes.includes(s)}
              onChange={() => setSizes((x) => toggle(x, s))}
            />
            {s}
          </label>
        ))}
      </SizeGrid>
      <Hint>
        {mode === "ready"
          ? "Покажемо речі, які вже пошиті у вашому розмірі."
          : "Спершу покажемо те, що вже є у вашому розмірі. Решту пошиємо для вас."}{" "}
        <Link href="/sizes">Розмірна сітка</Link>
      </Hint>
    </>
  );

  const colorBody = (
    <Options>
      <legend className="sr-only">Колір</legend>
      {colourNames.map((c) => (
        <label key={c}>
          <input
            type="checkbox"
            checked={colors.includes(c)}
            onChange={() => setColors((x) => toggle(x, c))}
          />
          <i style={{ backgroundColor: hexOf(c) }} aria-hidden="true" />
          {c}
        </label>
      ))}
    </Options>
  );

  const priceBody = (k: string) => (
    <Options>
      <legend className="sr-only">Ціна</legend>
      {PRICES.map((r) => (
        <label key={r.value}>
          <input
            type="radio"
            name={`price-${k}`}
            checked={price === r.value}
            onChange={() => setPrice(r.value)}
          />
          {r.label}
        </label>
      ))}
    </Options>
  );

  const sortBody = (
    <Options>
      <legend className="sr-only">Сортування</legend>
      {SORTS.map((s) => (
        <label key={s.value}>
          <input
            type="radio"
            name="sort"
            checked={sort === s.value}
            onChange={() => setSort(s.value)}
          />
          {s.label}
        </label>
      ))}
    </Options>
  );

  const open = (s: Sheet) => () => setSheet(s);

  return (
    <PageFrame $wide>
      <Crumbs
        items={
          category
            ? [
                { label: "Каталог", href: "/catalog" },
                { label: section.name, href: `/catalog/${section.slug}` },
                { label: category.name },
              ]
            : [{ label: "Каталог" }]
        }
      />
      <PageTitle>{category ? category.name : "Каталог"}</PageTitle>
      <Lede>{LEDE[mode]}</Lede>

      <Bar role="toolbar" aria-label="Фільтри">
        {/* Phone */}
        <BarButton
          type="button"
          data-narrow=""
          $on={active > 0}
          aria-haspopup="dialog"
          onClick={open("all")}
        >
          <Icon d={ICONS.filter} />
          Фільтри
          {active > 0 && <b>{active}</b>}
        </BarButton>

        {/* Desktop */}
        <BarButton
          type="button"
          data-wide=""
          aria-haspopup="dialog"
          onClick={open("section")}
        >
          <Icon d={ICONS.person} />
          {section.name}
          <Chevron />
        </BarButton>
        <BarButton
          type="button"
          data-wide=""
          $on={!!category}
          aria-haspopup="dialog"
          onClick={open("category")}
        >
          <Icon d={ICONS.category} />
          {category ? category.name : "Категорія"}
          <Chevron />
        </BarButton>
        <BarButton
          type="button"
          data-wide=""
          $on={mode !== "all"}
          aria-haspopup="dialog"
          onClick={open("mode")}
        >
          <Icon d={ICONS.mode} />
          {mode === "all" ? "Наявність" : modeLabel}
          <Chevron />
        </BarButton>
        {showSize && (
          <BarButton
            type="button"
            data-wide=""
            $on={sizes.length > 0}
            aria-haspopup="dialog"
            onClick={open("size")}
          >
            <Icon d={ICONS.size} />
            Розмір
            {sizes.length > 0 && <b>{sizes.length}</b>}
            <Chevron />
          </BarButton>
        )}
        {showColor && (
          <BarButton
            type="button"
            data-wide=""
            $on={colors.length > 0}
            aria-haspopup="dialog"
            onClick={open("color")}
          >
            <Icon d={ICONS.color} />
            Колір
            {colors.length > 0 && <b>{colors.length}</b>}
            <Chevron />
          </BarButton>
        )}
        <BarButton
          type="button"
          data-wide=""
          $on={price !== null}
          aria-haspopup="dialog"
          onClick={open("price")}
        >
          <Icon d={ICONS.price} />
          Ціна
          <Chevron />
        </BarButton>

        <span data-count="" aria-live="polite">
          {pieces(list.length)}
        </span>
        <BarButton
          type="button"
          $on={sort !== "rec"}
          aria-haspopup="dialog"
          onClick={open("sort")}
        >
          <Icon d={ICONS.sort} />
          {sortLabel}
          <Chevron />
        </BarButton>
      </Bar>

      <Count aria-live="polite">{pieces(list.length)}</Count>

      {list.length === 0 ? (
        <Empty>
          {mode === "ready" && base.length > 0 ? (
            <>
              <p>
                Зараз немає готових речей за цими фільтрами. Будь-яку модель
                пошиємо по вашій фігурі.
              </p>
              <button type="button" onClick={() => setBuyMode("custom")}>
                Показати моделі для пошиття
              </button>
            </>
          ) : base.length > 0 ? (
            <>
              <p>За цими фільтрами нічого не знайшли.</p>
              <button
                type="button"
                onClick={() => {
                  setSizes([]);
                  setColors([]);
                  setPrice(null);
                }}
              >
                Скинути фільтри
              </button>
            </>
          ) : (
            <>
              <p>
                Моделі цієї категорії ще фотографуємо. Таку річ можна замовити
                вже зараз: напишіть, що вам потрібно.
              </p>
              <a
                href={TELEGRAM_CHAT_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Написати в Telegram
              </a>
            </>
          )}
        </Empty>
      ) : (
        <Grid>
          {list.map((p, i) => (
            <li key={p.slug}>
              <ProductCard
                p={p}
                priority={i < 2}
                mode={mode}
                mySizes={mySizes}
              />
            </li>
          ))}
        </Grid>
      )}

      <FilterSheet
        open={sheet === "all"}
        title="Фільтри"
        onClose={close}
        onReset={resetAll}
        resultLabel={show}
      >
        <SheetSection>
          <h3>Для кого</h3>
          {sectionBody}
        </SheetSection>
        <SheetSection>
          <h3>Категорія</h3>
          {catBody}
        </SheetSection>
        <SheetSection>
          <h3>Наявність</h3>
          {modeBody("all")}
        </SheetSection>
        {showSize && (
          <SheetSection>
            <h3>Мій розмір</h3>
            {sizeBody}
          </SheetSection>
        )}
        {showColor && (
          <SheetSection>
            <h3>Колір</h3>
            {colorBody}
          </SheetSection>
        )}
        <SheetSection>
          <h3>Ціна</h3>
          {priceBody("all")}
        </SheetSection>
      </FilterSheet>

      <FilterSheet
        open={sheet === "section"}
        title="Для кого"
        onClose={close}
        onReset={close}
        resultLabel={show}
      >
        {sectionBody}
      </FilterSheet>
      <FilterSheet
        open={sheet === "category"}
        title="Категорія"
        onClose={close}
        onReset={close}
        resultLabel={show}
      >
        {catBody}
      </FilterSheet>
      <FilterSheet
        open={sheet === "mode"}
        title="Наявність"
        onClose={close}
        onReset={() => setBuyMode("all")}
        resultLabel={show}
      >
        {modeBody("one")}
      </FilterSheet>
      <FilterSheet
        open={sheet === "size"}
        title="Мій розмір"
        onClose={close}
        onReset={() => setSizes([])}
        resultLabel={show}
      >
        {sizeBody}
      </FilterSheet>
      <FilterSheet
        open={sheet === "color"}
        title="Колір"
        onClose={close}
        onReset={() => setColors([])}
        resultLabel={show}
      >
        {colorBody}
      </FilterSheet>
      <FilterSheet
        open={sheet === "price"}
        title="Ціна"
        onClose={close}
        onReset={() => setPrice(null)}
        resultLabel={show}
      >
        {priceBody("one")}
      </FilterSheet>
      <FilterSheet
        open={sheet === "sort"}
        title="Сортування"
        onClose={close}
        onReset={() => setSort("rec")}
        resultLabel={show}
      >
        {sortBody}
      </FilterSheet>
    </PageFrame>
  );
}

/** /catalog and /catalog/[section]: every piece of the section. */
export function SectionPage({ section }: { section: Section }) {
  return <CatalogBrowser section={section} />;
}

/** /catalog/[section]/[category]: the same grid, one category chip on. */
export function CategoryPage({
  section,
  category,
}: {
  section: Section;
  category: Category;
}) {
  return <CatalogBrowser section={section} category={category} />;
}

export default function CatalogPage() {
  return <SectionPage section={sections[0]} />;
}
