"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { theme } from "@/app/styles/theme";
import { PageFrame, SizeChips, MeasureFields, ModeSwitch } from "@/app/components/ui";
import {
  measurementsComplete,
  setBuyMode,
  useBuyMode,
  useMeasurements,
  type BuyMode,
} from "@/app/lib/buyMode";
import Crumbs from "../CatalogPage/Crumbs";
import LookStage from "./LookStage";
import { TELEGRAM_CHAT_URL } from "@/app/lib/socialLinks";
import { cart } from "@/app/lib/cart";
import {
  formatPrice,
  isInStock,
  productHref,
  sizesOf,
  stockSizes,
  hasStock,
  type Product,
} from "@/app/data/products";
import {
  bundleApplies,
  discounted,
  lookProducts,
  type Look,
  type LookCategory,
  type LookItem,
} from "@/app/data/looks";

/* ── Layout ── */

const Layout = styled.div`
  display: grid;
  gap: ${theme.spacing.xl};

  @media (min-width: ${theme.breakpoints.lg}) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: ${theme.spacing["3xl"]};
    align-items: start;
  }
`;

const Title = styled.h1`
  margin: ${theme.spacing.lg} 0 ${theme.spacing.xl};
  text-align: center;

  @media (min-width: ${theme.breakpoints.lg}) {
    margin-bottom: ${theme.spacing["2xl"]};
  }
`;

const Head = styled.div`
  margin-bottom: ${theme.spacing.lg};
`;

/* ── Item rows ── */

const Items = styled.ol`
  display: flex;
  flex-direction: column;
  border-top: 1px solid ${theme.colors.brand.powder};
`;

const Row = styled.li`
  position: relative;
  display: grid;
  grid-template-columns: 72px 1fr;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.md} 0;
  border-bottom: 1px solid ${theme.colors.brand.powder};

  &[data-off] > :not(.flash) {
    opacity: 0.6;
  }

  .flash {
    position: absolute;
    inset: 0 -${theme.spacing.md};
    z-index: -1;
    background-color: ${theme.colors.brand.milk};
    pointer-events: none;
  }
`;

const Thumb = styled(Link)`
  position: relative;
  width: 72px;
  height: 90px;
  overflow: hidden;
  background-color: ${theme.colors.brand.milk};

  img {
    object-fit: cover;
  }
`;

const RowBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  min-width: 0;
`;

const RowTop = styled.div`
  display: flex;
  justify-content: space-between;
  gap: ${theme.spacing.md};

  h2 {
    font-size: 1.25rem;
  }

  a {
    color: ${theme.colors.text.secondary};
    text-decoration: underline;
    text-decoration-color: ${theme.colors.brand.powder};
    text-underline-offset: 3px;
  }

  p {
    margin: 0;
    white-space: nowrap;
    font-family: ${theme.typography.fontFamily.heading};
    font-size: 1.125rem;
  }
`;

const Include = styled.label`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  min-height: ${theme.touch.min};
  align-self: flex-start;
  cursor: pointer;

  input {
    width: 22px;
    height: 22px;
    accent-color: ${theme.colors.brand.chocolate};
  }
`;

const Muted = styled.p`
  margin: 0;
  color: ${theme.colors.text.secondary};

  &[data-error] {
    color: ${theme.colors.accent.dark};
  }
`;

const Fit = styled.a`
  min-height: ${theme.touch.control};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: ${theme.spacing.lg};
  font-weight: 500;
  color: ${theme.colors.brand.chocolate};
  border: 1px solid ${theme.colors.brand.chocolate};
  border-radius: ${theme.borderRadius.sm};

  &:hover {
    color: ${theme.colors.brand.chocolate};
    background-color: ${theme.colors.brand.milk};
  }
`;

/* ── Sticky total bar ── */

const Bar = styled.div`
  position: fixed;
  inset: auto 0 0;
  z-index: ${theme.zIndex.sticky};
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.sm} ${theme.spacing.md}
    calc(${theme.spacing.sm} + env(safe-area-inset-bottom));
  background-color: ${theme.colors.brand.cream};
  border-top: 1px solid ${theme.colors.brand.powder};
`;

const Total = styled.div`
  line-height: 1.2;

  s {
    display: block;
    font-size: 1rem;
    color: ${theme.colors.text.light};
  }

  strong {
    font-family: ${theme.typography.fontFamily.heading};
    font-size: 1.375rem;
    font-weight: 500;
    color: ${theme.colors.brand.chocolate};
  }

  small {
    margin-left: ${theme.spacing.xs};
    font-size: 1rem;
    color: ${theme.colors.accent.dark};
  }
`;

const BarAction = styled.button`
  min-height: ${theme.touch.control};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 ${theme.spacing.md};
  font-size: 1rem;
  font-weight: 500;
  color: ${theme.colors.brand.cream};
  background-color: ${theme.colors.brand.chocolate};
  border-radius: ${theme.borderRadius.sm};

  &:hover {
    color: ${theme.colors.brand.cream};
  }
`;

const BarSpace = styled.div`
  height: calc(84px + env(safe-area-inset-bottom));
`;

/* ── Page ── */

/** on: null until she ticks or unticks it; the mode decides the default. */
type Choice = { size: string | null; on: boolean | null };

/* Quiet text button, the bridge to sewing the whole look to measure. */
const Bridge = styled.button`
  display: inline-flex;
  align-items: center;
  min-height: ${theme.touch.min};
  margin-top: ${theme.spacing.sm};
  padding: 0;
  font: inherit;
  text-align: left;
  color: ${theme.colors.brand.chocolate};
  background: none;
  text-decoration: underline;
  text-decoration-color: ${theme.colors.brand.rose};
  text-underline-offset: 6px;
  cursor: pointer;
`;

const MeasureWrap = styled.div`
  margin: ${theme.spacing.md} 0;
  scroll-margin-top: calc(var(--header-h) + ${theme.spacing.md});

  [data-error] {
    margin-top: ${theme.spacing.sm};
  }
`;

/** Sizes offered for one item in the chosen mode. */
const sizesFor = (product: Product, mode: BuyMode) =>
  mode === "ready" && !product.oneSize ? stockSizes(product) : sizesOf(product);

export default function LookPage({
  look,
  category,
}: {
  look: Look;
  category: LookCategory;
}) {
  const entries = lookProducts(look);
  const mode = useBuyMode();
  const measures = useMeasurements();
  const custom = mode === "custom";
  const measureRef = useRef<HTMLDivElement>(null);
  const [needMeasures, setNeedMeasures] = useState(false);
  const reduce = useReducedMotion();
  const rows = useRef<Record<string, HTMLLIElement | null>>({});
  const [flash, setFlash] = useState<string | null>(null);
  /** Garment lit up on the form; follows the last item picked. */
  const [active, setActive] = useState<string | null>(null);
  const [missing, setMissing] = useState<string[]>([]);
  const [added, setAdded] = useState(false);

  const [choice, setChoice] = useState<Record<string, Choice>>(() =>
    Object.fromEntries(
      entries.map(({ product }) => {
        return [
          product.slug,
          { size: product.oneSize ? sizesOf(product)[0] : null, on: null },
        ];
      }),
    ),
  );

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 1400);
    return () => clearTimeout(t);
  }, [flash]);

  /* Sewing to measure: every piece can be made, so all are in by default.
     Otherwise only what can be sent now (and, «в наявності», nothing else). */
  const isOn = (product: Product) => {
    if (mode === "ready" && !hasStock(product)) return false;
    return choice[product.slug].on ?? (custom || hasStock(product));
  };
  /** The size that goes to the cart, or null if she still has to pick. */
  const sizeOf = (product: Product) => {
    if (custom && !product.oneSize) return "custom";
    const s = choice[product.slug].size;
    return s !== null && sizesFor(product, mode).includes(s) ? s : null;
  };

  const chosen = entries.filter(({ product }) => isOn(product));
  const sum = chosen.reduce((n, { product }) => n + product.price, 0);
  const bundle = bundleApplies(
    look,
    chosen.map(({ product }) => product.slug),
  );
  const total = bundle ? discounted(sum, look.discount) : sum;

  const update = (slug: string, patch: Partial<Choice>) => {
    setChoice((c) => ({ ...c, [slug]: { ...c[slug], ...patch } }));
    setActive(slug);
    setMissing((m) => m.filter((s) => s !== slug));
    setAdded(false);
  };

  const goTo = (slug: string) => {
    rows.current[slug]?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "center",
    });
    setFlash(slug);
    setActive(slug);
  };

  const addAll = () => {
    if (custom && !measurementsComplete(measures)) {
      setNeedMeasures(true);
      measureRef.current?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
      measureRef.current?.querySelector("input")?.focus({ preventScroll: true });
      return;
    }
    const noSize = chosen
      .filter(({ product }) => !sizeOf(product))
      .map(({ product }) => product.slug);
    if (noSize.length) {
      setMissing(noSize);
      goTo(noSize[0]);
      rows.current[noSize[0]]?.querySelector("input")?.focus({ preventScroll: true });
      return;
    }
    cart.add(
      chosen.map(({ product }) => ({
        section: product.section,
        category: product.category,
        slug: product.slug,
        variantId: product.variants[0].id,
        size: sizeOf(product)!,
        look: look.slug,
      })),
    );
    setAdded(true);
  };

  const fitText = `Вітаю! Хочу образ «${look.name}» під свої мірки: ${entries
    .map(({ product }) => product.name)
    .join(", ")}. Як записатися на примірку?`;

  return (
    <PageFrame $wide>
      <Crumbs
        items={[
          { label: "Образи", href: "/looks" },
          { label: category.name, href: `/looks/${category.slug}` },
          { label: `«${look.name}»` },
        ]}
      />

      <Title>Образ «{look.name}»</Title>

      <Layout>
        <LookStage
          look={look}
          entries={entries}
          active={active}
          isOff={(slug) => {
            const e = entries.find(({ product }) => product.slug === slug);
            return e ? !isOn(e.product) : false;
          }}
          onPick={goTo}
        />

        <div>
          <Head>
            <Muted>{look.description}</Muted>
          </Head>
          <ModeSwitch />

          {custom ? (
            <MeasureWrap ref={measureRef}>
              <MeasureFields />
              {needMeasures && !measurementsComplete(measures) && (
                <Muted data-error="">
                  Вкажіть 4 мірки, щоб ми пошили образ по вашій фігурі.
                </Muted>
              )}
              <Bridge type="button" onClick={() => setBuyMode("all")}>
                Або оберіть стандартні розміри
              </Bridge>
            </MeasureWrap>
          ) : (
            <Bridge type="button" onClick={() => setBuyMode("custom")}>
              Не впевнені в розмірах? Пошиємо весь образ за вашими мірками
            </Bridge>
          )}

          <Items aria-label="Речі образу">
            {entries.map(({ item, product }) => (
              <ItemRow
                key={product.slug}
                ref={(el) => {
                  rows.current[product.slug] = el;
                }}
                item={item}
                product={product}
                choice={choice[product.slug]}
                on={isOn(product)}
                size={sizeOf(product)}
                mode={mode}
                flash={flash === product.slug}
                missing={missing.includes(product.slug)}
                onChange={(patch) => update(product.slug, patch)}
              />
            ))}
          </Items>

          <Muted style={{ marginTop: theme.spacing.md }}>
            {bundle
              ? `Усі речі в наявності обрано: знижка ${look.discount}% на образ.`
              : `Візьміть усі речі, що є в наявності, і отримаєте −${look.discount}% на образ.`}
          </Muted>

          {!custom && (
            <Fit
              href={`${TELEGRAM_CHAT_URL}?text=${encodeURIComponent(fitText)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Підігнати під мене
            </Fit>
          )}
        </div>
      </Layout>

      <BarSpace />
      <Bar>
        <Total aria-live="polite">
          {bundle && <s>{formatPrice(sum)}</s>}
          <strong>{formatPrice(total)}</strong>
          {bundle && <small>−{look.discount}%</small>}
        </Total>
        {added ? (
          <BarAction as={Link} href="/cart">
            Перейти в кошик
          </BarAction>
        ) : (
          <BarAction
            type="button"
            onClick={addAll}
            aria-disabled={chosen.length === 0}
            disabled={chosen.length === 0}
          >
            {chosen.length === entries.length
              ? "Додати весь образ у кошик"
              : `Додати в кошик (${chosen.length})`}
          </BarAction>
        )}
      </Bar>
    </PageFrame>
  );
}

/* ── One item of the look ── */

type RowProps = {
  item: LookItem;
  product: Product;
  choice: Choice;
  on: boolean;
  size: string | null;
  mode: BuyMode;
  flash: boolean;
  missing: boolean;
  onChange: (patch: Partial<Choice>) => void;
  ref: (el: HTMLLIElement | null) => void;
};

function ItemRow({ item, product, on, size, mode, flash, missing, onChange, ref }: RowProps) {
  const v = product.variants[0];
  const anyStock = hasStock(product);
  const sizes = sizesFor(product, mode);
  /* «В наявності» and nothing sewn yet: show it, but it cannot be taken. */
  const unavailable = mode === "ready" && !anyStock;
  const id = `look-item-${product.slug}`;

  return (
    <Row ref={ref} id={id} data-off={on ? undefined : ""}>
      <AnimatePresence>
        {flash && (
          <motion.span
            className="flash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />
        )}
      </AnimatePresence>

      <Thumb href={productHref(product)} tabIndex={-1} aria-hidden="true">
        <Image src={v.images[0]} alt="" fill sizes="72px" />
      </Thumb>

      <RowBody>
        <RowTop>
          <div>
            <h2>{item.short}</h2>
            <Link href={productHref(product)}>{product.name}</Link>
          </div>
          <p>{formatPrice(product.price)}</p>
        </RowTop>

        {product.oneSize ? (
          <Muted>Один розмір{anyStock ? ", є в наявності" : ""}</Muted>
        ) : mode === "custom" ? (
          <Muted>За вашими мірками · пошиємо за {product.leadTime}</Muted>
        ) : unavailable ? null : (
          <fieldset style={{ border: 0, padding: 0, margin: 0 }} disabled={!on}>
            <legend className="sr-only">Розмір: {item.short}</legend>
            <SizeChips
              name={`size-${product.slug}`}
              sizes={sizes}
              value={size}
              onChange={(s) => onChange({ size: s })}
              available={(s) => isInStock(v, s)}
            />
          </fieldset>
        )}

        {missing && <Muted data-error="">Оберіть розмір для цієї речі.</Muted>}
        {mode !== "custom" && !anyStock && (
          <Muted>
            {unavailable
              ? `Зараз немає в наявності. Можемо пошити за ${product.leadTime}.`
              : `Немає в наявності, пошиємо для вас за ${product.leadTime}.`}
          </Muted>
        )}

        {!unavailable && (
          <Include>
            <input
              type="checkbox"
              checked={on}
              onChange={(e) => onChange({ on: e.target.checked })}
            />
            {on ? "У кошик з образом" : "Додати до образу"}
          </Include>
        )}
      </RowBody>
    </Row>
  );
}
