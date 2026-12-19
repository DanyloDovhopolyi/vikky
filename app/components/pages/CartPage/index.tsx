"use client";

import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";
import { AnimatePresence, motion } from "motion/react";
import { theme } from "@/app/styles/theme";
import {
  PageFrame,
  PageTitle,
  Lede,
  DeliveryNote,
  MeasureFields,
} from "@/app/components/ui";
import {
  measurementsComplete,
  measurementsText,
  useMeasurements,
} from "@/app/lib/buyMode";
import { TELEGRAM_CHAT_URL, PHONE_TEL } from "@/app/lib/socialLinks";
import { cart, useCart, type CartLine } from "@/app/lib/cart";
import {
  findProduct,
  formatPrice,
  productHref,
  sizeLabel,
  isInStock,
  type Product,
} from "@/app/data/products";
import { bundleApplies, discounted, looks } from "@/app/data/looks";

type Priced = { line: CartLine; product: Product };

/** Groups cart lines by look and works out the totals. */
function price(lines: CartLine[]) {
  const priced: Priced[] = lines.flatMap((line) => {
    const product = findProduct(line.slug);
    return product ? [{ line, product }] : [];
  });

  const groups = looks
    .map((look) => {
      const items = priced.filter((p) => p.line.look === look.slug);
      const sum = items.reduce((n, p) => n + p.product.price * p.line.qty, 0);
      const applies =
        items.length > 0 &&
        bundleApplies(look, items.map((p) => p.product.slug));
      return {
        look,
        items,
        sum,
        saved: applies ? sum - discounted(sum, look.discount) : 0,
      };
    })
    .filter((g) => g.items.length > 0);

  const singles = priced.filter(
    (p) => !p.line.look || !looks.some((l) => l.slug === p.line.look),
  );
  const subtotal = priced.reduce((n, p) => n + p.product.price * p.line.qty, 0);
  const saved = groups.reduce((n, g) => n + g.saved, 0);
  return { groups, singles, subtotal, saved, total: subtotal - saved };
}

const Group = styled.section`
  margin-top: ${theme.spacing.xl};

  h2 {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: ${theme.spacing.md};
    padding-bottom: ${theme.spacing.sm};
    font-size: 1.375rem;
    border-bottom: 1px solid ${theme.colors.brand.powder};
  }

  h2 small {
    font-family: ${theme.typography.fontFamily.body};
    font-size: 1rem;
    font-weight: 400;
    color: ${theme.colors.accent.dark};
  }
`;

const Line = styled(motion.li)`
  display: grid;
  grid-template-columns: 72px 1fr;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.md} 0;
  border-bottom: 1px solid ${theme.colors.brand.powder};
  overflow: hidden;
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

const LineBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};

  > div:first-child {
    display: flex;
    justify-content: space-between;
    gap: ${theme.spacing.md};
  }

  a {
    color: ${theme.colors.text.primary};
    font-weight: 500;
  }

  span {
    color: ${theme.colors.text.secondary};
  }
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: ${theme.spacing.xs};
`;

const Stepper = styled.div`
  display: inline-flex;
  align-items: center;
  border: 1px solid ${theme.colors.brand.powder};
  border-radius: ${theme.borderRadius.sm};

  button {
    width: ${theme.touch.min};
    height: ${theme.touch.min};
    font-size: 1.25rem;
    color: ${theme.colors.brand.chocolate};
  }

  output {
    min-width: 32px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
`;

const Remove = styled.button`
  min-height: ${theme.touch.min};
  padding: 0 ${theme.spacing.sm};
  color: ${theme.colors.text.secondary};
  text-decoration: underline;
  text-underline-offset: 4px;
`;

const Summary = styled.dl`
  margin-top: ${theme.spacing.xl};
  padding: ${theme.spacing.lg};
  background-color: ${theme.colors.brand.milk};

  div {
    display: flex;
    justify-content: space-between;
    padding: ${theme.spacing.xs} 0;
  }

  dt {
    color: ${theme.colors.text.secondary};
  }

  div:last-child {
    margin-top: ${theme.spacing.sm};
    padding-top: ${theme.spacing.md};
    border-top: 1px solid ${theme.colors.brand.powder};
  }

  div:last-child dt,
  div:last-child dd {
    font-family: ${theme.typography.fontFamily.heading};
    font-size: 1.375rem;
    color: ${theme.colors.brand.chocolate};
  }
`;

const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.lg};

  a {
    min-height: ${theme.touch.control};
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 500;
    border-radius: ${theme.borderRadius.sm};
  }

  a:first-child {
    color: ${theme.colors.brand.cream};
    background-color: ${theme.colors.brand.chocolate};
  }

  a:not(:first-child) {
    color: ${theme.colors.brand.chocolate};
    border: 1px solid ${theme.colors.brand.chocolate};
  }

  p {
    margin-top: ${theme.spacing.sm};
    color: ${theme.colors.text.secondary};
  }
`;

const Empty = styled.div`
  margin-top: ${theme.spacing.xl};

  div {
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.sm};
    margin-top: ${theme.spacing.lg};
  }

  a {
    min-height: ${theme.touch.control};
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 500;
    color: ${theme.colors.brand.chocolate};
    border: 1px solid ${theme.colors.brand.chocolate};
    border-radius: ${theme.borderRadius.sm};
  }

  a:first-child {
    color: ${theme.colors.brand.cream};
    background-color: ${theme.colors.brand.chocolate};
  }
`;

/** How and when this line reaches her: the honest status of the piece. */
function lineStatus({ line, product }: Priced) {
  if (line.size === "custom")
    return { ready: false, text: `За вашими мірками · пошиємо за ${product.leadTime}` };
  const variant = product.variants.find((v) => v.id === line.variantId) ?? product.variants[0];
  const size = line.size === "ONE" ? "Один розмір" : `Розмір ${line.size}`;
  return isInStock(variant, line.size)
    ? { ready: true, text: `${size} · в наявності` }
    : { ready: false, text: `${size} · пошиємо за ${product.leadTime}` };
}

const Status = styled.span<{ $ready: boolean }>`
  && {
    color: ${({ $ready }) =>
      $ready ? theme.colors.brand.chocolate : theme.colors.text.secondary};
  }
`;

const CustomWrap = styled.section`
  margin-top: ${theme.spacing.lg};

  > p {
    margin: 0 0 ${theme.spacing.sm};
    color: ${theme.colors.text.secondary};
  }
`;

function CartLineRow({ line, product }: Priced) {
  const status = lineStatus({ line, product });
  return (
    <Line
      layout
      initial={false}
      exit={{ opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0 }}
      transition={{ type: "spring", bounce: 0, visualDuration: 0.3 }}
    >
      <Thumb href={productHref(product)} tabIndex={-1} aria-hidden="true">
        <Image src={product.variants[0].images[0]} alt="" fill sizes="72px" />
      </Thumb>
      <LineBody>
        <div>
          <Link href={productHref(product)}>{product.name}</Link>
          <span>{formatPrice(product.price * line.qty)}</span>
        </div>
        <Status $ready={status.ready}>{status.text}</Status>
        <Controls>
          <Stepper role="group" aria-label={`Кількість: ${product.name}`}>
            <button
              type="button"
              aria-label="Менше"
              onClick={() => cart.setQty(line.id, line.qty - 1)}
            >
              −
            </button>
            <output aria-live="polite">{line.qty}</output>
            <button
              type="button"
              aria-label="Більше"
              onClick={() => cart.setQty(line.id, line.qty + 1)}
            >
              +
            </button>
          </Stepper>
          <Remove type="button" onClick={() => cart.remove(line.id)}>
            Прибрати
          </Remove>
        </Controls>
      </LineBody>
    </Line>
  );
}

/**
 * Cart. Checkout is a stub for now: the order goes to Telegram as text,
 * the atelier confirms sizes and payment in the chat.
 */
const DeliveryWrap = styled.div`
  margin: ${theme.spacing.lg} 0;
`;

export default function CartPage() {
  const lines = useCart();
  const measures = useMeasurements();
  const { groups, singles, subtotal, saved, total } = price(lines);
  const hasCustom = lines.some((l) => l.size === "custom");

  const orderText = [
    "Вітаю! Хочу оформити замовлення:",
    ...[...groups.flatMap((g) => g.items), ...singles].map(
      ({ line, product }) =>
        `• ${product.name}, ${
          line.size === "custom"
            ? "за моїми мірками"
            : `розмір ${sizeLabel(line.size)}`
        }, ${line.qty} шт.`,
    ),
    hasCustom
      ? measurementsComplete(measures)
        ? `Мої мірки: ${measurementsText(measures)}`
        : "Мірки надішлю окремо."
      : "",
    saved ? `Знижка за образ: −${formatPrice(saved)}` : "",
    `Разом: ${formatPrice(total)}`,
  ]
    .filter(Boolean)
    .join("\n");
  const fittingText =
    "Вітаю! Хочу записатися на примірку речей із кошика. Коли можна прийти?";

  if (lines.length === 0) {
    return (
      <PageFrame>
        <PageTitle>Кошик</PageTitle>
        <Empty>
          <Lede>
            Тут поки порожньо. Оберіть річ у каталозі або цілий образ: за
            образ повністю діє знижка.
          </Lede>
          <div>
            <Link href="/looks">Дивитись образи</Link>
            <Link href="/catalog">Перейти в каталог</Link>
          </div>
        </Empty>
      </PageFrame>
    );
  }

  return (
    <PageFrame>
      <PageTitle>Кошик</PageTitle>

      {groups.map((g) => (
        <Group key={g.look.slug} aria-labelledby={`g-${g.look.slug}`}>
          <h2 id={`g-${g.look.slug}`}>
            Образ «{g.look.name}»
            {g.saved > 0 && <small>−{g.look.discount}% за образ</small>}
          </h2>
          <ul>
            <AnimatePresence initial={false}>
              {g.items.map((p) => (
                <CartLineRow key={p.line.id} {...p} />
              ))}
            </AnimatePresence>
          </ul>
        </Group>
      ))}

      {singles.length > 0 && (
        <Group aria-labelledby="g-singles">
          <h2 id="g-singles">Окремі речі</h2>
          <ul>
            <AnimatePresence initial={false}>
              {singles.map((p) => (
                <CartLineRow key={p.line.id} {...p} />
              ))}
            </AnimatePresence>
          </ul>
        </Group>
      )}

      <Summary>
        <div>
          <dt>Речі</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        {saved > 0 && (
          <div>
            <dt>Знижка за образ</dt>
            <dd>−{formatPrice(saved)}</dd>
          </div>
        )}
        <div>
          <dt>Разом</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </Summary>

      {hasCustom && (
        <CustomWrap aria-label="Мірки для пошиття">
          <p>
            Ці речі пошиємо по вашій фігурі. Майстриня напише вам, щоб
            уточнити деталі.
          </p>
          <MeasureFields />
        </CustomWrap>
      )}

      <DeliveryWrap>
        <DeliveryNote />
      </DeliveryWrap>

      <Actions>
        <a
          href={`${TELEGRAM_CHAT_URL}?text=${encodeURIComponent(orderText)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Оформити замовлення
        </a>
        <a
          href={`${TELEGRAM_CHAT_URL}?text=${encodeURIComponent(fittingText)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Забронювати примірку
        </a>
        <a href={PHONE_TEL}>Зателефонувати</a>
        <p>
          Замовлення відкриється в Telegram з усім списком. Ми підтвердимо
          розмір і наявність та надішлемо реквізити для оплати.
        </p>
      </Actions>
    </PageFrame>
  );
}
