"use client";

import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { PageFrame, PageTitle, Lede } from "@/app/components/ui";
import Crumbs from "../CatalogPage/Crumbs";
import { TELEGRAM_CHAT_URL } from "@/app/lib/socialLinks";
import { formatPrice } from "@/app/data/products";
import {
  lookCategories,
  getLooksIn,
  lookHref,
  lookProducts,
  availableSlugs,
  discounted,
  type LookCategory,
} from "@/app/data/looks";

const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${theme.spacing.md};
  margin-top: ${theme.spacing.xl};

  @media (min-width: ${theme.breakpoints.lg}) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: ${theme.spacing.lg};
  }
`;

const Tile = styled(Link)`
  display: flex;
  flex-direction: column;
  height: 100%;
  color: ${theme.colors.text.primary};
  background-color: ${theme.colors.brand.milk};

  &:hover {
    color: ${theme.colors.text.primary};
  }
`;

const Cover = styled.div`
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background-color: ${theme.colors.brand.powder};

  img {
    object-fit: cover;
    object-position: 50% 20%;
  }
`;

/* No photo yet: an empty dress-form outline, so the tile never looks broken. */
const FormMark = () => (
  <svg
    viewBox="0 0 80 100"
    width="40%"
    aria-hidden="true"
    style={{ position: "absolute", inset: 0, margin: "auto", color: theme.colors.brand.milk }}
  >
    <path
      d="M40 8v6m-14 6c4-4 24-4 28 0 3 10 1 18-3 24 6 8 8 20 6 32H23c-2-12 0-24 6-32-4-6-6-14-3-24Zm14 56v16m-10 0h20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Label = styled.div`
  flex: 1;
  padding: ${theme.spacing.sm} ${theme.spacing.md} ${theme.spacing.md};

  h2 {
    font-size: 1.25rem;
  }

  p {
    margin: 2px 0 0;
    font-size: 1rem;
    line-height: 1.4;
    color: ${theme.colors.text.secondary};
  }
`;

/** /looks: the look categories. */
export function LooksIndex() {
  return (
    <PageFrame $wide>
      <Crumbs items={[{ label: "Образи" }]} />
      <PageTitle>Образи</PageTitle>
      <Lede>
        Речі, які ми зібрали разом на манекені. Беріть увесь образ зі
        знижкою або окремі речі.
      </Lede>

      <Grid>
        {lookCategories.map((c) => {
          const first = getLooksIn(c.slug)[0];
          return (
            <li key={c.slug}>
              <Tile href={`/looks/${c.slug}`}>
                <Cover>
                  {first ? (
                    <Image
                      src={first.photo.src}
                      alt=""
                      fill
                      priority
                      sizes="(min-width: 1024px) 280px, 50vw"
                    />
                  ) : (
                    <FormMark />
                  )}
                </Cover>
                <Label>
                  <h2>{c.name}</h2>
                  <p>{c.blurb}</p>
                </Label>
              </Tile>
            </li>
          );
        })}
      </Grid>
    </PageFrame>
  );
}

/*
 * Look card, after the user's reference: photo on the left, the story on the
 * right, a hairline, then the brand mark with the look price and the full
 * price struck through. Square, powder border, no shadow (creatore rules).
 */
const Cards = styled.ul`
  display: grid;
  gap: ${theme.spacing.lg};
  margin-top: ${theme.spacing.xl};

  @media (min-width: ${theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const LookCard = styled(Link)`
  display: grid;
  grid-template-columns: 44% 1fr;
  height: 100%;
  color: ${theme.colors.text.primary};
  background-color: ${theme.colors.brand.cream};
  border: 1px solid ${theme.colors.brand.powder};
  border-radius: ${theme.borderRadius.sm};
  overflow: hidden;
  transition: border-color ${theme.transitions.fast};

  &:hover {
    color: ${theme.colors.text.primary};
    border-color: ${theme.colors.brand.chocolate};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.brand.chocolate};
    outline-offset: 2px;
  }
`;

const CardPhoto = styled.div`
  position: relative;
  min-height: 15rem;
  overflow: hidden;
  background-color: ${theme.colors.brand.milk};

  img {
    object-fit: cover;
    object-position: 50% 15%;
  }
`;

const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: ${theme.spacing.md};

  h2 {
    margin: 0;
    font-family: ${theme.typography.fontFamily.accent};
    font-size: 1.5rem;
    font-weight: 400;
    text-transform: none;
    text-align: left;
    text-wrap: balance;
    color: ${theme.colors.brand.chocolate};
  }

  p {
    display: -webkit-box;
    margin: ${theme.spacing.sm} 0 0;
    overflow: hidden;
    font-size: 1rem;
    line-height: 1.45;
    color: ${theme.colors.text.secondary};
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 4;
  }

  @media (min-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.lg};
  }
`;

const Facts = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.xs};
  margin-top: ${theme.spacing.md};

  li {
    padding: 2px ${theme.spacing.sm};
    font-size: 0.875rem;
    color: ${theme.colors.brand.chocolate};
    background-color: ${theme.colors.brand.milk};
  }
`;

const Foot = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-top: auto;
  padding-top: ${theme.spacing.md};
  border-top: 1px solid ${theme.colors.brand.powder};

  /* Brand mark in place of the reference's logo circle. */
  > span {
    flex: none;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    font-family: ${theme.typography.fontFamily.accent};
    font-size: 1rem;
    color: ${theme.colors.brand.cream};
    background-color: ${theme.colors.brand.chocolate};
    border-radius: 50%;
  }

  div {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 ${theme.spacing.sm};
    min-width: 0;
  }

  strong {
    font-size: 1.125rem;
    font-weight: 600;
    white-space: nowrap;
    color: ${theme.colors.brand.chocolate};
  }

  s {
    white-space: nowrap;
    color: ${theme.colors.text.light};
  }
`;

/* The card needs room for the hairline: spacing above the footer. */
const Spacer = styled.div`
  flex: 1;
  min-height: ${theme.spacing.md};
`;

const Empty = styled.div`
  margin-top: ${theme.spacing.xl};
  color: ${theme.colors.text.secondary};

  a {
    display: inline-flex;
    align-items: center;
    min-height: ${theme.touch.control};
    margin-top: ${theme.spacing.lg};
    padding: 0 ${theme.spacing.xl};
    color: ${theme.colors.brand.cream};
    background-color: ${theme.colors.brand.chocolate};
    border-radius: ${theme.borderRadius.sm};
  }
`;

const pieces = (n: number) => (n === 1 ? "1 річ" : n < 5 ? `${n} речі` : `${n} речей`);

/** /looks/[category]: the looks of one category. */
export function LookCategoryPage({ category }: { category: LookCategory }) {
  const list = getLooksIn(category.slug);

  return (
    <PageFrame $wide>
      <Crumbs items={[{ label: "Образи", href: "/looks" }, { label: category.name }]} />
      <PageTitle>{category.name}</PageTitle>
      <Lede>{category.blurb}</Lede>

      {list.length === 0 ? (
        <Empty>
          <p>
            Ці образи ще збираємо на манекені. Опишіть подію чи настрій,
            і ми запропонуємо речі під вас.
          </p>
          <a href={TELEGRAM_CHAT_URL} target="_blank" rel="noopener noreferrer">
            Написати в Telegram
          </a>
        </Empty>
      ) : (
        <Cards>
          {list.map((look, i) => {
            const items = lookProducts(look);
            /* Same total as the look page: only items that are in stock. */
            const inStock = availableSlugs(look);
            const sum = items
              .filter(({ product }) => inStock.includes(product.slug))
              .reduce((n, { product }) => n + product.price, 0);
            return (
              <li key={look.slug}>
                <LookCard href={lookHref(look)}>
                  <CardPhoto>
                    <Image
                      src={look.photo.src}
                      alt={look.photo.alt}
                      fill
                      priority={i === 0}
                      sizes="(min-width: 1024px) 260px, 44vw"
                    />
                  </CardPhoto>
                  <CardBody>
                    <h2>«{look.name}»</h2>
                    <p>{look.description}</p>
                    <Facts aria-label="Про образ">
                      <li>{pieces(items.length)}</li>
                      <li>−{look.discount}% за весь образ</li>
                    </Facts>
                    <Spacer />
                    <Foot>
                      <span aria-hidden="true">VD</span>
                      <div>
                        <strong>
                          <span className="sr-only">Ціна образу: </span>
                          {formatPrice(discounted(sum, look.discount))}
                        </strong>
                        <s>
                          <span className="sr-only">Без знижки: </span>
                          {formatPrice(sum)}
                        </s>
                      </div>
                    </Foot>
                  </CardBody>
                </LookCard>
              </li>
            );
          })}
        </Cards>
      )}
    </PageFrame>
  );
}
