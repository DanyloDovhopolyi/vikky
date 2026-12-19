"use client";

import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { Lede, PageFrame, PageTitle } from "@/app/components/ui";
import { ButtonA, ButtonLink, MoreLink } from "@/app/components/ui/Atelier";
import Crumbs from "../CatalogPage/Crumbs";
import { useTranslations } from "@/app/i18n";
import { JsonLd, faqJsonLd } from "@/app/lib/jsonLd";
import { TELEGRAM_CHAT_URL } from "@/app/lib/socialLinks";

/*
 * Price list in the manner of the reference site: the popular items as a row
 * of underlined names, then each group as a quiet two-column list.
 */

const Section = styled.section`
  margin-top: ${theme.spacing["3xl"]};

  h2 {
    margin-bottom: ${theme.spacing.xl};
    text-align: center;
  }
`;

const Popular = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${theme.spacing.xl} ${theme.spacing.lg};
  text-align: center;

  li {
    flex: 0 1 150px;
  }

  b {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    min-height: calc(2lh + 4px);
    padding-bottom: ${theme.spacing.xs};
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    border-bottom: 1px solid ${theme.colors.brand.chocolate};
  }

  span {
    display: block;
    margin-top: ${theme.spacing.sm};
    color: ${theme.colors.text.secondary};
  }
`;

const List = styled.ul`
  border-top: 1px solid ${theme.colors.brand.chocolate};

  li {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: ${theme.spacing.lg};
    padding: ${theme.spacing.md} 0;
    border-bottom: 1px solid ${theme.colors.brand.powder};
  }

  span:last-child {
    flex-shrink: 0;
    font-weight: 500;
    white-space: nowrap;
  }
`;

const Ask = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing["2xl"]};
  text-align: center;

  p {
    max-width: 40ch;
    margin-bottom: ${theme.spacing.sm};
    color: ${theme.colors.text.secondary};
  }
`;

/* Full-bleed chocolate band inside the narrow frame. */
const Course = styled.section`
  margin: ${theme.spacing["3xl"]} calc(50% - 50vw) 0;
  padding: ${theme.spacing["3xl"]} ${theme.spacing.lg};
  color: ${theme.colors.brand.cream};
  background-color: ${theme.colors.brand.chocolate};
  text-align: center;

  h2 {
    color: inherit;
    margin-bottom: ${theme.spacing.md};
  }

  p {
    max-width: 48ch;
    margin: 0 auto ${theme.spacing.xl};
    color: ${theme.colors.brand.milk};
  }
`;

const Faq = styled.div`
  border-top: 1px solid ${theme.colors.brand.chocolate};

  details {
    border-bottom: 1px solid ${theme.colors.brand.powder};
  }

  summary {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: ${theme.spacing.md};
    min-height: 64px;
    padding: ${theme.spacing.sm} 0;
    font-weight: 500;
    cursor: pointer;
    list-style: none;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary::after {
    content: "+";
    flex-shrink: 0;
    font-size: 1.5rem;
    font-weight: 300;
  }

  details[open] summary::after {
    content: "−";
  }

  p {
    padding-bottom: ${theme.spacing.lg};
    color: ${theme.colors.text.secondary};
  }
`;

const amount = (price: string) => price.replace("₴", "грн");

/** Short names for the popular row; the full names stay in the lists below. */
const SHORT: Record<string, string> = {
  "Сукня мінімальної складності (прямий силует)": "Сукня",
  "Вечірня сукня до коліна": "Вечірня сукня",
  "Блуза / сорочка класична": "Блуза",
  "Штани класичні": "Штани",
  "Спортивний костюм дорослий": "Спортивний костюм",
};

export default function PricesPage() {
  const t = useTranslations();
  const { prices, pricesPage, faq } = t;
  const band = pricesPage.courseBand;
  // Answers still waiting for the client's copy are not shown.
  const questions = faq.items.filter((i) => !i.q.includes("{{") && !i.a.includes("{{"));

  return (
    <PageFrame>
      <Crumbs items={[{ label: pricesPage.breadcrumb }]} />
      <PageTitle>{prices.title}</PageTitle>
      <Lede>{prices.subtitle}</Lede>

      <Section aria-labelledby="popular-title">
        <h2 id="popular-title">{prices.featured.title}</h2>
        <Popular>
          {prices.featured.items.map((i) => (
            <li key={i.name}>
              <b>{SHORT[i.name] ?? i.name}</b>
              <span>{amount(i.price)}</span>
            </li>
          ))}
        </Popular>
      </Section>

      {prices.groups.map((g, gi) => (
        <Section key={g.title} aria-labelledby={`group-${gi}`}>
          <h2 id={`group-${gi}`}>{g.title}</h2>
          <List>
            {g.items.map((i) => (
              <li key={i.name}>
                <span>{i.name}</span>
                <span>{amount(i.price)}</span>
              </li>
            ))}
          </List>
        </Section>
      ))}

      <Ask>
        <p>
          Надішліть фото моделі, і ми назвемо точну ціну з тканиною.
        </p>
        <ButtonA href={TELEGRAM_CHAT_URL} target="_blank" rel="noopener noreferrer">
          {prices.cta}
        </ButtonA>
        <MoreLink href="/sizes">{prices.sizesLink}</MoreLink>
      </Ask>

      <Course aria-labelledby="course-title">
        <h2 id="course-title">{band.title}</h2>
        <p>{band.text}</p>
        <ButtonLink href="/course" $tone="outline-light">
          {band.button}
        </ButtonLink>
      </Course>

      {questions.length > 0 && (
        <Section aria-labelledby="faq-title">
          <JsonLd data={faqJsonLd(questions)} />
          <h2 id="faq-title">{faq.title}</h2>
          <Faq>
            {questions.map((i) => (
              <details key={i.q}>
                <summary>{i.q}</summary>
                <p>{i.a}</p>
              </details>
            ))}
          </Faq>
        </Section>
      )}
    </PageFrame>
  );
}
