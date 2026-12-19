"use client";

import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { PageFrame, PageTitle, Lede } from "@/app/components/ui";
import Crumbs from "../CatalogPage/Crumbs";
import ContactButtons from "@/app/components/layout/ContactButtons";
import { ADDRESS, HOURS, MAP_URL, PHONES } from "@/app/lib/socialLinks";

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
    color: ${theme.colors.text.secondary};
  }

  dd {
    font-family: ${theme.typography.fontFamily.heading};
    font-size: 1.375rem;
    color: ${theme.colors.brand.chocolate};
  }

  a {
    display: inline-flex;
    align-items: center;
    min-height: ${theme.touch.min};
    color: inherit;
    text-decoration: underline;
    text-decoration-color: ${theme.colors.brand.rose};
    text-decoration-thickness: 1px;
    text-underline-offset: 6px;
  }

  dd + dd {
    margin-top: -${theme.spacing.xs};
  }
`;

export default function ContactsPage() {
  return (
    <PageFrame>
      <Crumbs items={[{ label: "Контакти" }]} />
      <PageTitle>Контакти</PageTitle>
      <Lede>
        Приходьте на примірку або напишіть, що хочете пошити. Відповідаємо
        в робочі години.
      </Lede>

      <List>
        <div>
          <dt>Адреса</dt>
          <dd>
            <a href={MAP_URL} target="_blank" rel="noopener noreferrer">
              {ADDRESS}
            </a>
          </dd>
        </div>
        <div>
          <dt>Години роботи</dt>
          <dd>{HOURS}</dd>
        </div>
        <div>
          <dt>Телефони</dt>
          {PHONES.map((p) => (
            <dd key={p.tel}>
              <a href={p.tel}>{p.label}</a>
            </dd>
          ))}
        </div>
      </List>

      <ContactButtons />
    </PageFrame>
  );
}
