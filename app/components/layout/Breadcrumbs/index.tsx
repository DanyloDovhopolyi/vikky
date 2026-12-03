"use client";

import Link from "next/link";
import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { useTranslations } from "@/app/i18n";

const Nav = styled.nav`
  margin-bottom: ${theme.spacing.xl};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};

  ol {
    display: flex;
    flex-wrap: wrap;
    gap: ${theme.spacing.sm};
  }

  li + li::before {
    content: "/";
    margin-right: ${theme.spacing.sm};
    color: ${theme.colors.text.light};
  }

  a {
    color: ${theme.colors.primary.main};
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

export default function Breadcrumbs({ current }: { current: string }) {
  const t = useTranslations();

  return (
    <Nav aria-label={t.breadcrumbs.label}>
      <ol>
        <li>
          <Link href="/">{t.breadcrumbs.home}</Link>
        </li>
        <li aria-current="page">{current}</li>
      </ol>
    </Nav>
  );
}
