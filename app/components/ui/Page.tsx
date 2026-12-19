"use client";

import styled from "styled-components";
import { theme } from "@/app/styles/theme";

/** Frame for every inner page: clears the fixed header, mobile gutters. */
export const PageFrame = styled.div<{ $wide?: boolean }>`
  width: 100%;
  max-width: ${({ $wide }) => ($wide ? "1200px" : "760px")};
  margin: 0 auto;
  padding: calc(var(--header-h) + ${theme.spacing.lg}) ${theme.spacing.lg}
    ${theme.spacing["3xl"]};

  @media (max-width: ${theme.breakpoints.sm}) {
    padding-left: ${theme.spacing.md};
    padding-right: ${theme.spacing.md};
  }
`;

export const PageTitle = styled.h1`
  margin: ${theme.spacing.lg} 0 ${theme.spacing.sm};
  text-align: center;
`;

export const Lede = styled.p`
  max-width: 46ch;
  margin: ${theme.spacing.sm} auto 0;
  text-align: center;
  color: ${theme.colors.text.secondary};
`;

/** Section switch built from links: each state has its own URL. */
export const SegmentNav = styled.nav`
  margin: ${theme.spacing.lg} 0;
  border-bottom: 1px solid ${theme.colors.brand.powder};

  ul {
    display: flex;
    gap: ${theme.spacing.lg};
    overflow-x: auto;
    scrollbar-width: none;
  }

  a {
    position: relative;
    display: inline-flex;
    align-items: center;
    min-height: ${theme.touch.min};
    font-size: 1.0625rem;
    color: ${theme.colors.text.secondary};
    white-space: nowrap;
  }

  /* Selected: underline shape plus colour (never colour alone). */
  a[aria-current="page"] {
    color: ${theme.colors.brand.chocolate};
    font-weight: 500;
  }

  a[aria-current="page"]::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    border-bottom: 2px solid ${theme.colors.brand.chocolate};
  }
`;
