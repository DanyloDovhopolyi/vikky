"use client";

import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { PageFrame, PageTitle, Lede } from "@/app/components/ui";
import Crumbs from "../CatalogPage/Crumbs";
import ContactButtons from "@/app/components/layout/ContactButtons";
import { DELIVERY_TERMS } from "@/app/data/delivery";

const List = styled.dl`
  margin: ${theme.spacing.xl} 0;
  border-top: 1px solid ${theme.colors.brand.powder};

  div {
    display: grid;
    gap: ${theme.spacing.xs};
    padding: ${theme.spacing.lg} 0;
    border-bottom: 1px solid ${theme.colors.brand.powder};
  }

  dt {
    font-size: 1.125rem;
    font-weight: 500;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: ${theme.colors.brand.chocolate};
  }

  dd {
    margin: 0;
  }
`;

const Ask = styled.p`
  margin-bottom: ${theme.spacing.md};
  text-align: center;
  color: ${theme.colors.text.secondary};
`;

export default function DeliveryPage() {
  return (
    <PageFrame>
      <Crumbs items={[{ label: "Доставка й оплата" }]} />
      <PageTitle>Доставка й оплата</PageTitle>
      <Lede>
        Надсилаємо по всій Україні та за кордон. Перед відправкою завжди
        напишемо вам і все підтвердимо.
      </Lede>

      <List>
        {DELIVERY_TERMS.map((t) => (
          <div key={t.id}>
            <dt>{t.title}</dt>
            <dd>{t.text}</dd>
          </div>
        ))}
      </List>

      <Ask>Залишились питання? Напишіть або зателефонуйте нам.</Ask>
      <ContactButtons />
    </PageFrame>
  );
}
