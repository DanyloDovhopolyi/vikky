"use client";

import Link from "next/link";
import styled, { css } from "styled-components";
import { theme } from "@/app/styles/theme";

/*
 * Building blocks in the manner of the reference atelier site (creatore.ua):
 * calm centred sections with thin capital titles, square buttons and
 * underlined "Докладніше" links. Colours are Vikky's own: chocolate on cream.
 */

/** A home-page band: generous space, centred title, narrow content. */
export const Band = styled.section<{ $tone?: "cream" | "milk" }>`
  padding: ${theme.spacing["3xl"]} ${theme.spacing.lg};
  background-color: ${({ $tone }) =>
    $tone === "milk" ? theme.colors.brand.milk : theme.colors.brand.cream};
  text-align: center;

  @media (min-width: ${theme.breakpoints.lg}) {
    padding: ${theme.spacing["4xl"]} ${theme.spacing["2xl"]};
  }
`;

export const BandTitle = styled.h2`
  margin: 0 auto ${theme.spacing.xl};
  max-width: 22ch;

  @media (min-width: ${theme.breakpoints.lg}) {
    margin-bottom: ${theme.spacing["2xl"]};
  }
`;

/** Body copy in a band: a comfortable measure, left aligned for reading. */
export const BandText = styled.div`
  max-width: 62ch;
  margin: 0 auto;
  text-align: left;

  b {
    font-weight: 600;
  }
`;

const buttonBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: ${theme.touch.control};
  padding: 0 ${theme.spacing.xl};
  font-family: inherit;
  font-size: 1rem;
  font-weight: 500;
  text-align: center;
  border: 1px solid transparent;
  border-radius: 0;
  cursor: pointer;
  /* Hover inverts the button (filled ↔ outline), as on the reference site. */
  transition: background-color 200ms ease-out, color 200ms ease-out;
`;

type Tone = "solid" | "light" | "outline-light";

const tones: Record<Tone, ReturnType<typeof css>> = {
  /** Chocolate on cream pages. */
  solid: css`
    color: ${theme.colors.brand.cream};
    background-color: ${theme.colors.brand.chocolate};
    border-color: ${theme.colors.brand.chocolate};

    &:hover {
      color: ${theme.colors.brand.chocolate};
      background-color: transparent;
    }
  `,
  /** Cream on photos and dark bands. */
  light: css`
    color: ${theme.colors.brand.chocolate};
    background-color: ${theme.colors.brand.cream};
    border-color: ${theme.colors.brand.cream};

    &:hover {
      color: ${theme.colors.brand.cream};
      background-color: transparent;
    }
  `,
  /** Thin cream outline on dark bands, for the less important action. */
  "outline-light": css`
    color: ${theme.colors.brand.cream};
    background-color: transparent;
    border-color: ${theme.colors.brand.cream};

    &:hover {
      color: ${theme.colors.brand.chocolate};
      background-color: ${theme.colors.brand.cream};
    }
  `,
};

export const ButtonLink = styled(Link)<{ $tone?: Tone; $wide?: boolean }>`
  ${buttonBase}
  ${({ $tone = "solid" }) => tones[$tone]}
  ${({ $wide }) => $wide && "width: 100%;"}
`;

export const ButtonA = styled.a<{ $tone?: Tone; $wide?: boolean }>`
  ${buttonBase}
  ${({ $tone = "solid" }) => tones[$tone]}
  ${({ $wide }) => $wide && "width: 100%;"}
`;

export const Button = styled.button<{ $tone?: Tone; $wide?: boolean }>`
  ${buttonBase}
  ${({ $tone = "solid" }) => tones[$tone]}
  ${({ $wide }) => $wide && "width: 100%;"}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

/** Quiet text link with an underline, like «Докладніше». */
export const MoreLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: ${theme.touch.min};
  font-weight: 500;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 5px;

  &:hover {
    color: ${theme.colors.brand.chocolate};
    text-decoration-color: ${theme.colors.brand.rose};
  }
`;

/**
 * Photo tile with a translucent chocolate bar across the middle carrying a
 * capital label: the catalog tile of the reference site.
 */
export const LabelTile = styled(Link)`
  position: relative;
  display: block;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background-color: ${theme.colors.brand.cream};

  img {
    object-fit: cover;
  }

  span {
    position: absolute;
    left: 50%;
    top: 50%;
    translate: -50% -50%;
    width: 72%;
    padding: ${theme.spacing.md} ${theme.spacing.sm};
    font-size: 1rem;
    font-weight: 400;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-align: center;
    color: ${theme.colors.brand.cream};
    background-color: rgba(59, 36, 24, 0.72);
    transition: background-color 200ms ease-out;
  }

  &:hover span {
    color: ${theme.colors.brand.cream};
    background-color: rgba(59, 36, 24, 0.88);
  }

`;
