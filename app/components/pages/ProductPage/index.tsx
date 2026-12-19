"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";
import { AnimatePresence, motion } from "motion/react";
import { theme } from "@/app/styles/theme";
import {
  PageFrame,
  SizeChips,
  DeliveryNote,
  MeasureFields,
} from "@/app/components/ui";
import {
  measurementsComplete,
  setBuyMode,
  useBuyMode,
  useMeasurements,
} from "@/app/lib/buyMode";
import Crumbs from "../CatalogPage/Crumbs";
import { TELEGRAM_CHAT_URL } from "@/app/lib/socialLinks";
import { cart } from "@/app/lib/cart";
import {
  formatPrice,
  isInStock,
  sizesOf,
  stockSizes,
  type Category,
  type Section,
  type Product,
} from "@/app/data/products";
import { looks, lookHref } from "@/app/data/looks";

const Title = styled.h1`
  margin: ${theme.spacing.lg} auto ${theme.spacing.xl};
  max-width: 24ch;
  text-align: center;
`;

const Layout = styled.div`
  display: grid;
  gap: ${theme.spacing.lg};

  @media (min-width: ${theme.breakpoints.lg}) {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    gap: ${theme.spacing["3xl"]};
    align-items: start;
  }
`;

const Frame = styled.div`
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  margin: 0 -${theme.spacing.md};
  background-color: ${theme.colors.brand.cream};

  img {
    object-fit: cover;
  }

  @media (min-width: ${theme.breakpoints.sm}) {
    margin: 0;
  }

  @media (min-width: ${theme.breakpoints.lg}) {
    position: sticky;
    top: calc(var(--header-h) + ${theme.spacing.lg});
  }
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

/* Promises as a plain bullet list, then specs with bold keys, as on the
   reference product sheet. */
const Promises = styled.ul`
  padding-left: 1.25rem;
  list-style: disc;

  li + li {
    margin-top: ${theme.spacing.xs};
  }

  li::marker {
    color: ${theme.colors.brand.chocolate};
  }
`;

const Specs = styled.dl`
  div {
    display: flex;
    flex-wrap: wrap;
    gap: 0 0.4em;
  }

  dt {
    font-weight: 600;
  }

  dt::after {
    content: ":";
  }

  dd {
    margin: 0;
  }
`;

const Price = styled.p`
  font-size: 1.375rem;
  color: ${theme.colors.brand.chocolate};

  b {
    font-size: 1rem;
    font-weight: 600;
    margin-right: 0.5em;
  }
`;

const Group = styled.fieldset`
  border: 0;
  padding: 0;
  margin: 0;

  legend {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: ${theme.spacing.sm};
    color: ${theme.colors.text.secondary};
  }

  legend a {
    min-height: ${theme.touch.min};
    display: inline-flex;
    align-items: center;
    color: ${theme.colors.brand.chocolate};
    text-decoration: underline;
    text-decoration-color: ${theme.colors.brand.rose};
    text-underline-offset: 4px;
  }
`;

const Note = styled.p`
  margin-top: ${theme.spacing.sm};
  color: ${theme.colors.text.secondary};
`;

/* Quiet text button: the bridge between ready sizes and sewing to measure. */
const Bridge = styled.button`
  display: inline-flex;
  align-items: center;
  min-height: ${theme.touch.min};
  margin-top: ${theme.spacing.xs};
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

const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

const AddButton = styled.button`
  position: relative;
  min-height: ${theme.touch.control};
  overflow: hidden;
  font-size: 1rem;
  font-weight: 500;
  color: ${theme.colors.brand.cream};
  background-color: ${theme.colors.brand.chocolate};

  &[aria-disabled="true"] {
    color: ${theme.colors.text.secondary};
    background-color: ${theme.colors.brand.milk};
    cursor: not-allowed;
  }

  span {
    display: block;
  }
`;

const FitLink = styled.a`
  min-height: ${theme.touch.control};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  color: ${theme.colors.brand.chocolate};
  border: 1px solid ${theme.colors.brand.chocolate};
  border-radius: ${theme.borderRadius.sm};

  &:hover {
    color: ${theme.colors.brand.chocolate};
    background-color: ${theme.colors.brand.milk};
  }
`;

const InLook = styled(Link)`
  display: grid;
  grid-template-columns: 56px 1fr;
  gap: ${theme.spacing.md};
  align-items: center;
  padding: ${theme.spacing.sm};
  color: ${theme.colors.text.primary};
  background-color: ${theme.colors.brand.milk};
  border-radius: ${theme.borderRadius.sm};

  &:hover {
    color: ${theme.colors.text.primary};
  }

  div:first-child {
    position: relative;
    width: 56px;
    height: 72px;
    overflow: hidden;
  }

  img {
    object-fit: cover;
  }

  strong {
    display: block;
    font-weight: 600;
  }

  span {
    color: ${theme.colors.text.secondary};
  }
`;

export default function ProductPage({
  product,
  section,
  category,
}: {
  product: Product;
  section: Section;
  category: Category;
}) {
  const variant = product.variants[0];
  const mode = useBuyMode();
  const measures = useMeasurements();
  const ready = stockSizes(product);
  /* «В наявності» offers only what is sewn already; otherwise every size. */
  const sizes = mode === "ready" && !product.oneSize ? ready : sizesOf(product);
  const [picked, setPicked] = useState<string | null>(
    product.oneSize ? sizesOf(product)[0] : null,
  );
  /* «Пошиття по фігурі» means her measurements, unless the item is one size. */
  const custom = !product.oneSize && (mode === "custom" || picked === "custom");
  const size = custom
    ? "custom"
    : picked !== null && sizes.includes(picked)
      ? picked
      : null;
  const setSize = setPicked;
  const canAdd = custom ? measurementsComplete(measures) : size !== null;
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(t);
  }, [added]);

  const inStock = size !== null && size !== "custom" && isInStock(variant, size);
  const look = looks.find((l) => l.items.some((i) => i.product === product.slug));

  const fitText = `Вітаю! Хочу підігнати під себе: ${product.name} (${formatPrice(product.price)}). Підкажіть, будь ласка, як записатися на мірки.`;
  const fitUrl = `${TELEGRAM_CHAT_URL}?text=${encodeURIComponent(fitText)}`;

  const add = () => {
    if (!size || !canAdd) return;
    cart.add([
      {
        section: product.section,
        category: product.category,
        slug: product.slug,
        variantId: variant.id,
        size,
      },
    ]);
    setAdded(true);
  };

  return (
    <PageFrame $wide>
      <Crumbs
        items={[
          { label: "Каталог", href: "/catalog" },
          { label: section.name, href: `/catalog/${section.slug}` },
          { label: category.name, href: `/catalog/${section.slug}/${category.slug}` },
          { label: product.name },
        ]}
      />
      <Title>{product.name}</Title>

      <Layout>
        <Frame>
          <Image
            src={variant.images[0]}
            alt={`${product.name}, ${variant.name.toLowerCase()}`}
            fill
            priority
            sizes="(min-width: 1024px) 600px, 100vw"
          />
        </Frame>

        <Info>
          <p>{product.description}</p>

          <Promises>
            <li>Ціна вже включає тканину і роботу.</li>
            <li>Будь-яку модель пошиємо у вашому розмірі й кольорі.</li>
            <li>Одна примірка в ательє: підгонку зробимо на місці.</li>
          </Promises>

          <Specs>
            <div>
              <dt>Колір</dt>
              <dd>{variant.name}</dd>
            </div>
            <div>
              <dt>Тканина</dt>
              <dd>{product.details[0]}</dd>
            </div>
            {product.details.length > 1 && (
              <div>
                <dt>Деталі</dt>
                <dd>{product.details.slice(1).join(", ").toLowerCase()}</dd>
              </div>
            )}
            <div>
              <dt>Пошиття під замовлення</dt>
              <dd>{product.leadTime}</dd>
            </div>
          </Specs>

          <Price>
            <b>Ціна:</b>
            {formatPrice(product.price)}
          </Price>

          {product.oneSize ? (
            <Note>
              Один розмір.{" "}
              {inStock
                ? "Є в наявності, надішлемо одразу після підтвердження."
                : `Пошиємо для вас за ${product.leadTime}.`}
            </Note>
          ) : custom ? (
            <div>
              <MeasureFields leadTime={product.leadTime} />
              <Bridge
                type="button"
                onClick={() => {
                  setPicked(null);
                  if (mode === "custom") setBuyMode("all");
                }}
              >
                Або оберіть стандартний розмір
              </Bridge>
            </div>
          ) : sizes.length === 0 ? (
            <div>
              <Note>
                Зараз цієї моделі немає в наявності. Пошиємо її по вашій
                фігурі за {product.leadTime}.
              </Note>
              <Bridge type="button" onClick={() => setBuyMode("custom")}>
                Пошити по моїй фігурі
              </Bridge>
            </div>
          ) : (
            <Group>
              <legend>
                Розмір
                <Link href="/sizes">Розмірна сітка</Link>
              </legend>
              <SizeChips
                name="size"
                sizes={sizes}
                value={size}
                onChange={setSize}
                available={(s) => isInStock(variant, s)}
              />
              <Note aria-live="polite">
                {size === null
                  ? mode === "ready"
                    ? "Ці розміри вже пошиті й чекають на вас."
                    : "Суцільна рамка: є в наявності. Пунктир: пошиємо для вас."
                  : inStock
                    ? `${size} є в наявності, надішлемо одразу після підтвердження.`
                    : `${size} пошиємо для вас за ${product.leadTime}.`}
              </Note>
              <Bridge type="button" onClick={() => setPicked("custom")}>
                Не впевнені в розмірі? Пошиємо за вашими мірками
              </Bridge>
            </Group>
          )}

          <Actions>
            <AddButton
              type="button"
              aria-disabled={!canAdd}
              onClick={add}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={added ? "added" : "add"}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ type: "spring", bounce: 0, visualDuration: 0.25 }}
                >
                  {added
                    ? "Додано в кошик"
                    : custom && !canAdd
                      ? "Вкажіть мірки"
                      : size === null
                        ? "Оберіть розмір"
                        : "Додати в кошик"}
                </motion.span>
              </AnimatePresence>
            </AddButton>
            <span role="status" className="sr-only">
              {added ? `${product.name} додано в кошик` : ""}
            </span>
            {!custom && (
              <FitLink href={fitUrl} target="_blank" rel="noopener noreferrer">
                Підігнати під мене
              </FitLink>
            )}
          </Actions>

          <DeliveryNote />

          {look && (
            <InLook href={lookHref(look)}>
              <div>
                <Image src={look.photo.src} alt="" fill sizes="56px" />
              </div>
              <div>
                <strong>Цей товар в образі «{look.name}»</strong>
                <span>Дивитись увесь образ, −{look.discount}% разом</span>
              </div>
            </InLook>
          )}
        </Info>
      </Layout>
    </PageFrame>
  );
}
