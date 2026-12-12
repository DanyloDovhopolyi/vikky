"use client";

import Link from "next/link";
import Image from "next/image";
import styled from "styled-components";
import { theme, transition } from "@/app/styles/theme";
import { Container, ButtonLink } from "@/app/components/ui";
import { TELEGRAM_CHAT_URL } from "@/app/lib/socialLinks";
import {
  sections,
  getCategoriesIn,
  getProductsIn,
  countInSection,
  formatPrice,
  type Section,
  type Category,
} from "@/app/data/products";
import Crumbs from "./Crumbs";

const Page = styled.div`
  padding: 9rem 0 ${theme.spacing["4xl"]};
  background-color: ${theme.colors.background.primary};

  @media (max-width: ${theme.breakpoints.md}) {
    padding-top: 6.5rem;
  }
`;

const Head = styled.header`
  margin-bottom: ${theme.spacing["2xl"]};

  p {
    max-width: 52ch;
    margin-top: ${theme.spacing.md};
    color: ${theme.colors.text.secondary};
  }
`;

/* ── Text index: a plain list of links, like a printed catalogue ── */

const Index = styled.ul`
  border-top: 1px solid ${theme.colors.primary.main};
`;

const IndexLink = styled(Link)`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: ${theme.spacing.lg};
  min-height: 44px;
  padding: ${theme.spacing.lg} 0;
  border-bottom: 1px solid ${theme.colors.secondary.dark};
  font-family: ${theme.typography.fontFamily.heading};
  font-size: clamp(1.5rem, 3.4vw, 2.25rem);
  color: ${theme.colors.text.primary};
  transition: ${transition(["color", "padding-left"], theme.transitions.normal)};

  small {
    flex-shrink: 0;
    font-family: ${theme.typography.fontFamily.body};
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.light};
  }

  &:hover {
    color: ${theme.colors.primary.main};
    padding-left: ${theme.spacing.md};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.accent.main};
    outline-offset: 4px;
  }
`;

const models = (n: number) =>
  n === 0 ? "незабаром" : n === 1 ? "1 модель" : n < 5 ? `${n} моделі` : `${n} моделей`;

/** /catalog: Жіночий / Чоловічий / Дитячий одяг, as text. */
export default function CatalogPage() {
  return (
    <Page>
      <Container $maxWidth="880px">
        <Crumbs items={[{ label: "Каталог" }]} />
        <Head>
          <h1>Каталог</h1>
          <p>Оберіть розділ. Є готові речі в наявності, а будь-яку модель можна замовити у своєму розмірі й кольорі.</p>
        </Head>

        <Index>
          {sections.map((s) => (
            <li key={s.slug}>
              <IndexLink href={`/catalog/${s.slug}`}>
                {s.name}
                <small>{models(countInSection(s.slug))}</small>
              </IndexLink>
            </li>
          ))}
        </Index>
      </Container>
    </Page>
  );
}

/** /catalog/[section]: the categories of one section, as text. */
export function SectionPage({ section }: { section: Section }) {
  const cats = getCategoriesIn(section.slug);

  return (
    <Page>
      <Container $maxWidth="880px">
        <Crumbs
          items={[{ label: "Каталог", href: "/catalog" }, { label: section.name }]}
        />
        <Head>
          <h1>{section.name}</h1>
        </Head>

        <Index>
          {cats.map((c) => (
            <li key={c.slug}>
              <IndexLink href={`/catalog/${section.slug}/${c.slug}`}>
                {c.name}
                <small>{models(getProductsIn(section.slug, c.slug).length)}</small>
              </IndexLink>
            </li>
          ))}
        </Index>
      </Container>
    </Page>
  );
}

/* ── Product grid: photos start only here ── */

const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${theme.spacing["2xl"]} ${theme.spacing.lg};

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing.xl} ${theme.spacing.md};
  }
`;

const Card = styled(Link)`
  display: block;
  color: inherit;

  &:focus-visible {
    outline: 2px solid ${theme.colors.accent.main};
    outline-offset: 4px;
  }
`;

const Photo = styled.div`
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background-color: ${theme.colors.background.secondary};

  img {
    object-fit: cover;
    transition: ${transition(["transform"], theme.transitions.slower)};
  }

  ${Card}:hover & img {
    transform: scale(1.03);
  }
`;

const Meta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: ${theme.spacing.md};
  padding-top: ${theme.spacing.md};

  h2 {
    font-size: ${theme.typography.fontSize.lg};
  }

  span {
    white-space: nowrap;
    color: ${theme.colors.text.secondary};
  }
`;

const Swatches = styled.div`
  display: flex;
  gap: ${theme.spacing.xs};
  padding-top: ${theme.spacing.sm};

  i {
    width: 14px;
    height: 14px;
    border-radius: ${theme.borderRadius.full};
    box-shadow: inset 0 0 0 1px rgba(42, 29, 23, 0.25);
  }
`;

const Empty = styled.div`
  max-width: 52ch;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${theme.spacing.lg};
  color: ${theme.colors.text.secondary};
`;

/** /catalog/[section]/[category]: the products, with photos. */
export function CategoryPage({
  section,
  category,
}: {
  section: Section;
  category: Category;
}) {
  const items = getProductsIn(section.slug, category.slug);

  return (
    <Page>
      <Container>
        <Crumbs
          items={[
            { label: "Каталог", href: "/catalog" },
            { label: section.name, href: `/catalog/${section.slug}` },
            { label: category.name },
          ]}
        />
        <Head>
          <h1>{category.name}</h1>
          <p>{section.name}</p>
        </Head>

        {items.length === 0 ? (
          <Empty>
            <p>
              Моделі в цій категорії зʼявляться незабаром. Але ми можемо
              пошити таку річ на замовлення: напишіть, що вам потрібно.
            </p>
            <ButtonLink
              href={TELEGRAM_CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Написати в Telegram
            </ButtonLink>
          </Empty>
        ) : (
          <Grid>
            {items.map((p, i) => (
              <li key={p.slug}>
                <Card href={`/catalog/${section.slug}/${category.slug}/${p.slug}`}>
                  <Photo>
                    <Image
                      src={p.variants[0].images[0]}
                      alt={p.name}
                      fill
                      priority={i < 3}
                      sizes="(max-width: 1024px) 50vw, 33vw"
                    />
                  </Photo>
                  <Meta>
                    <h2>{p.name}</h2>
                    <span>{formatPrice(p.price)}</span>
                  </Meta>
                  <Swatches
                    aria-label={`Кольори: ${p.variants.map((v) => v.name).join(", ")}`}
                  >
                    {p.variants.map((v) => (
                      <i key={v.id} style={{ backgroundColor: v.hex }} />
                    ))}
                  </Swatches>
                </Card>
              </li>
            ))}
          </Grid>
        )}
      </Container>
    </Page>
  );
}
