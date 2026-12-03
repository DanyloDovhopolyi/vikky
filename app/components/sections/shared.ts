"use client";

import styled, { css } from "styled-components";
import { theme } from "@/app/styles/theme";

/** Dashed "stitch" line — the recurring motif of the atelier sections. */
export const stitch = (color: string = "var(--price)") =>
  `repeating-linear-gradient(90deg, ${color} 0 7px, transparent 7px 12px)`;

/**
 * Dark section: deep brand colour behind light text. Sections opt in with
 * `${darkSurface}`; child components read the surface tokens, so they adapt
 * without knowing which surface they sit on.
 */
export const darkSurface = css`
  --surface: ${theme.colors.primary.main};
  --ink: ${theme.colors.white};
  --muted: rgba(255, 255, 255, 0.74);
  --rule: rgba(255, 255, 255, 0.2);
  --price: ${theme.colors.accent.light};
  background-color: var(--surface);
  color: var(--muted);
`;

/** Tinted light section. */
export const tintSurface = css`
  --surface: ${theme.colors.background.secondary};
  background-color: var(--surface);
`;

/** Heading on the left, content on the right; stacks on tablets and phones. */
export const Split = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: ${theme.spacing["3xl"]};
  align-items: start;

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: minmax(0, 1fr);
    gap: ${theme.spacing.xl};
  }
`;

export const Aside = styled.div`
  > a {
    margin-top: ${theme.spacing.xl};
    white-space: normal;
    text-align: center;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    > a {
      width: 100%;
    }
  }
`;

export const SectionTitle = styled.h2`
  margin-bottom: ${theme.spacing.md};
`;

/** Page heading on inner pages (/course, /prices). */
export const PageTitle = styled.h1`
  font-size: clamp(2rem, 1.4rem + 2.2vw, 3.25rem);
  margin-bottom: ${theme.spacing.md};
`;

export const SectionSubtitle = styled.p`
  max-width: 34ch;
  font-size: ${theme.typography.fontSize.md};
  color: var(--muted);
  line-height: ${theme.typography.lineHeight.relaxed};

  @media (max-width: ${theme.breakpoints.lg}) {
    max-width: 60ch;
  }
`;

export const CenteredHeader = styled.div`
  text-align: center;
  max-width: 640px;
  margin: 0 auto ${theme.spacing["2xl"]};
`;

export const CenteredActions = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${theme.spacing["2xl"]};

  a {
    white-space: normal;
    text-align: center;
  }
`;
