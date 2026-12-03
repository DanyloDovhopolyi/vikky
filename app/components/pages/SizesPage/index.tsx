"use client";

import Link from "next/link";
import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { Container, Section, ButtonLink } from "@/app/components/ui";
import { Breadcrumbs } from "@/app/components/layout";
import { Contacts } from "@/app/components/sections";
import {
  Split,
  Aside,
  PageTitle,
  SectionSubtitle,
} from "@/app/components/sections/shared";
import { useTranslations } from "@/app/i18n";
import { TELEGRAM_CHAT_URL } from "@/app/lib/socialLinks";

const SizesSection = styled(Section)`
  background-color: ${theme.colors.background.primary};
  padding-top: 128px;

  @media (max-width: ${theme.breakpoints.md}) {
    padding-top: 104px;
  }
`;

const PricesLink = styled.p`
  margin-top: ${theme.spacing.lg};

  a {
    color: ${theme.colors.primary.main};
    font-weight: ${theme.typography.fontWeight.medium};
    text-decoration: underline;
    text-underline-offset: 4px;
  }
`;

const TableScroll = styled.div`
  overflow-x: auto;
  border-top: 1px solid ${theme.colors.primary.main};
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;

  th,
  td {
    padding: ${theme.spacing.md};
    text-align: left;
    white-space: nowrap;
    border-bottom: 1px solid ${theme.colors.secondary.dark};
  }

  th {
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${theme.colors.text.secondary};
  }

  td {
    font-size: ${theme.typography.fontSize.md};
    color: var(--ink);
  }

  th:first-child,
  td:first-child {
    padding-left: 0;
  }

  td:first-child {
    font-family: ${theme.typography.fontFamily.accent};
    font-size: ${theme.typography.fontSize.xl};
    font-style: italic;
    font-weight: ${theme.typography.fontWeight.semibold};
    color: ${theme.colors.primary.main};
  }

  tbody tr:hover {
    background-color: ${theme.colors.background.secondary};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    th,
    td {
      padding: ${theme.spacing.sm} ${theme.spacing.md};
    }
  }
`;

const Note = styled.p`
  margin-top: ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
`;

export default function SizesPage() {
  const t = useTranslations();
  const sc = t.prices.sizeChart;

  return (
    <>
      <SizesSection>
        <Container>
          <Breadcrumbs current={t.sizesPage.breadcrumb} />
          <Split>
            <Aside>
              <PageTitle>{sc.title}</PageTitle>
              <SectionSubtitle>{sc.lead}</SectionSubtitle>
              <ButtonLink
                href={TELEGRAM_CHAT_URL}
                target="_blank"
                rel="noopener noreferrer"
                $size="lg"
              >
                {sc.cta}
              </ButtonLink>
              <PricesLink>
                <Link href="/prices">{sc.pricesLink}</Link>
              </PricesLink>
            </Aside>

            <div>
              <TableScroll>
                <Table>
                  <thead>
                    <tr>
                      {sc.headers.map((h) => (
                        <th key={h} scope="col">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sc.rows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, j) => (
                          <td key={j}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </TableScroll>
              <Note>{sc.note}</Note>
            </div>
          </Split>
        </Container>
      </SizesSection>

      <Contacts />
    </>
  );
}
