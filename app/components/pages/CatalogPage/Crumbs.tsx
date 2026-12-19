"use client";

import Link from "next/link";
import styled from "styled-components";
import { theme } from "@/app/styles/theme";

const Nav = styled.nav`
  margin-bottom: ${theme.spacing.md};
  font-size: 1rem;
  color: ${theme.colors.text.secondary};

  ol {
    display: flex;
    flex-wrap: wrap;
    column-gap: ${theme.spacing.sm};
  }

  li {
    display: inline-flex;
    align-items: center;
    min-height: ${theme.touch.min};
  }

  li + li::before {
    content: "/";
    margin-right: ${theme.spacing.sm};
    color: ${theme.colors.brand.rose};
  }

  a {
    display: inline-flex;
    align-items: center;
    min-height: ${theme.touch.min};
    color: ${theme.colors.primary.main};
    text-decoration: underline;
    text-decoration-color: ${theme.colors.brand.rose};
    text-underline-offset: 4px;
  }
`;

export type Crumb = { label: string; href?: string };

/** Breadcrumb trail for the catalogue: Головна / Каталог / Категорія / Товар. */
export default function Crumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Головна", href: "/" }, ...items];

  return (
    <Nav aria-label="Навігація по сайту">
      <ol>
        {all.map((c, i) => (
          <li key={c.label} aria-current={i === all.length - 1 ? "page" : undefined}>
            {c.href && i < all.length - 1 ? (
              <Link href={c.href}>{c.label}</Link>
            ) : (
              c.label
            )}
          </li>
        ))}
      </ol>
    </Nav>
  );
}
