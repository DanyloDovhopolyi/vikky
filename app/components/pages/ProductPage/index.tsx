"use client";

import { useState } from "react";
import Image from "next/image";
import styled from "styled-components";
import { theme, transition } from "@/app/styles/theme";
import { Container, Button } from "@/app/components/ui";
import Crumbs from "../CatalogPage/Crumbs";
import { TELEGRAM_CHAT_URL } from "@/app/lib/socialLinks";
import {
  SIZES,
  formatPrice,
  type Category,
  type Section,
  type Product,
  type Size,
} from "@/app/data/products";

const Page = styled.div`
  padding: 9rem 0 ${theme.spacing["4xl"]};
  background-color: ${theme.colors.background.primary};

  @media (max-width: ${theme.breakpoints.md}) {
    padding-top: 6.5rem;
  }
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: ${theme.spacing["3xl"]};
  align-items: start;

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: minmax(0, 1fr);
    gap: ${theme.spacing.xl};
  }
`;

const Gallery = styled.div`
  position: sticky;
  top: 6rem;

  @media (max-width: ${theme.breakpoints.lg}) {
    position: static;
  }
`;

const Frame = styled.div`
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background-color: ${theme.colors.background.secondary};

  img {
    object-fit: cover;
  }
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

const Category = styled.p`
  font-size: ${theme.typography.fontSize.xs};
  letter-spacing: ${theme.typography.letterSpacing.widest};
  text-transform: uppercase;
  color: ${theme.colors.accent.dark};
`;

const Title = styled.h1`
  font-size: clamp(2rem, 4vw, 3rem);
`;

const Price = styled.p`
  font-family: ${theme.typography.fontFamily.heading};
  font-size: ${theme.typography.fontSize["2xl"]};
  color: ${theme.colors.primary.main};
`;

const Group = styled.fieldset`
  border: 0;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};

  legend {
    padding: 0;
    margin-bottom: ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};

    strong {
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
    }
  }
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.sm};
`;

const Swatch = styled.button<{ $hex: string }>`
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  background: none;
  border: 1px solid transparent;
  border-radius: ${theme.borderRadius.full};
  cursor: pointer;
  transition: ${transition(["border-color"], theme.transitions.fast)};

  &::before {
    content: "";
    width: 28px;
    height: 28px;
    border-radius: ${theme.borderRadius.full};
    background-color: ${({ $hex }) => $hex};
    box-shadow: inset 0 0 0 1px rgba(42, 29, 23, 0.25);
  }

  &[aria-pressed="true"] {
    border-color: ${theme.colors.primary.main};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.accent.main};
    outline-offset: 2px;
  }
`;

const SizeButton = styled.button<{ $available: boolean }>`
  min-width: 52px;
  min-height: 44px;
  padding: 0 ${theme.spacing.md};
  font-family: inherit;
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
  color: ${theme.colors.primary.main};
  background-color: transparent;
  border: 1px ${({ $available }) => ($available ? "solid" : "dashed")}
    ${theme.colors.primary.light};
  transition: ${transition(["background-color", "color"], theme.transitions.fast)};

  &[aria-pressed="true"] {
    background-color: ${theme.colors.primary.main};
    color: ${theme.colors.white};
    border-style: solid;
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.accent.main};
    outline-offset: 2px;
  }
`;

const Hint = styled.p`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.light};
`;

const Status = styled.div<{ $ready: boolean }>`
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  border-left: 3px solid
    ${({ $ready }) =>
      $ready ? theme.colors.primary.main : theme.colors.accent.main};
  background-color: ${theme.colors.background.paper};

  strong {
    display: block;
    color: ${theme.colors.text.primary};
  }

  span {
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};
  }
`;

const Details = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  padding-top: ${theme.spacing.lg};
  border-top: 1px solid ${theme.colors.secondary.dark};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
`;

const CUSTOM = "custom";
type Choice = Size | typeof CUSTOM;

export default function ProductPage({
  product,
  section,
  category,
}: {
  product: Product;
  section: Section;
  category: Category;
}) {
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [size, setSize] = useState<Choice | null>(null);

  const variant =
    product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const inStock = size !== null && size !== CUSTOM && variant.inStock.includes(size);
  const ready = size !== null && inStock;

  const sizeLabel = size === CUSTOM ? "за моїми мірками" : (size ?? "");
  const message = `Вітаю! Хочу ${ready ? "купити" : "замовити"}: ${product.name}, колір ${variant.name.toLowerCase()}, розмір ${sizeLabel}.`;
  const orderUrl = `${TELEGRAM_CHAT_URL}?text=${encodeURIComponent(message)}`;

  return (
    <Page>
      <Container>
        <Crumbs
          items={[
            { label: "Каталог", href: "/catalog" },
            { label: section.name, href: `/catalog/${section.slug}` },
            {
              label: category.name,
              href: `/catalog/${section.slug}/${category.slug}`,
            },
            { label: product.name },
          ]}
        />
        <Layout>
          <Gallery>
            <Frame>
              <Image
                key={variant.id}
                src={variant.images[0]}
                alt={`${product.name}, ${variant.name.toLowerCase()}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </Frame>
          </Gallery>

          <Info>
            <div>
              <Category>{category.name}</Category>
              <Title>{product.name}</Title>
            </div>
            <Price>{formatPrice(product.price)}</Price>
            <p>{product.description}</p>

            <Group>
              <legend>
                Колір: <strong>{variant.name}</strong>
              </legend>
              <Row>
                {product.variants.map((v) => (
                  <Swatch
                    key={v.id}
                    type="button"
                    $hex={v.hex}
                    aria-label={v.name}
                    aria-pressed={v.id === variant.id}
                    onClick={() => setVariantId(v.id)}
                  />
                ))}
              </Row>
              <Hint>Потрібен інший колір? Оберіть «Замовити» нижче.</Hint>
            </Group>

            <Group>
              <legend>
                Розмір: <strong>{sizeLabel ?? "оберіть"}</strong>
              </legend>
              <Row>
                {SIZES.map((s) => (
                  <SizeButton
                    key={s}
                    type="button"
                    $available={variant.inStock.includes(s)}
                    aria-pressed={size === s}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </SizeButton>
                ))}
                <SizeButton
                  type="button"
                  $available={false}
                  aria-pressed={size === CUSTOM}
                  onClick={() => setSize(CUSTOM)}
                >
                  Свої мірки
                </SizeButton>
              </Row>
              <Hint>Суцільна рамка: є в наявності. Пунктир: шиємо під замовлення.</Hint>
            </Group>

            <Status $ready={ready} aria-live="polite">
              {size === null ? (
                <>
                  <strong>Оберіть розмір</strong>
                  <span>Покажемо, чи є річ в наявності.</span>
                </>
              ) : ready ? (
                <>
                  <strong>В наявності, 1 шт.</strong>
                  <span>Можна забрати в ательє або відправити Новою поштою.</span>
                </>
              ) : (
                <>
                  <strong>Під замовлення</strong>
                  <span>Пошиття {product.leadTime}, залежно від завантаження.</span>
                </>
              )}
            </Status>

            <Button
              as="a"
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              $size="lg"
              $fullWidth
              aria-disabled={size === null}
              onClick={(e: React.MouseEvent) => {
                if (size === null) e.preventDefault();
              }}
            >
              {size === null ? "Оберіть розмір" : ready ? "Купити" : "Замовити"}
            </Button>

            <Details>
              {product.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </Details>
          </Info>
        </Layout>
      </Container>
    </Page>
  );
}
