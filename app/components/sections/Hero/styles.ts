import styled from "styled-components";
import { motion } from "motion/react";
import { theme } from "@/app/styles/theme";
import { Container, ButtonLink } from "@/app/components/ui";
import { stitch } from "../shared";

export const HeroSection = styled(motion.section)`
  background-color: ${theme.colors.background.primary};
  padding: 140px 0 ${theme.spacing["3xl"]};

  @media (max-width: ${theme.breakpoints.md}) {
    padding: 104px 0 ${theme.spacing["2xl"]};
  }
`;

export const HeroGrid = styled(Container)`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: ${theme.spacing["3xl"]};
  align-items: end;

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing["2xl"]};
  }
`;

export const Copy = styled.div`
  padding-bottom: ${theme.spacing.lg};
`;

/* one line of the hero copy that rises in turn */
export const Rise = styled(motion.div)``;

/* Brand block: the line-drawn logo, the motto and where we are. */
export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xl};
  margin-bottom: ${theme.spacing.xl};

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing.md};
  }
`;

/* the round line-drawn emblem: mother and daughters */
export const Logo = styled(motion.div)`
  flex-shrink: 0;
  width: 220px;

  img {
    display: block;
    width: 100%;
    height: auto;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    width: 136px;
  }
`;

export const Tagline = styled.p`
  font-family: ${theme.typography.fontFamily.accent};
  font-size: clamp(1.375rem, 1.1rem + 1vw, 2rem);
  font-style: italic;
  line-height: 1.2;
  color: ${theme.colors.primary.main};
`;

export const Place = styled.p`
  font-size: ${theme.typography.fontSize.sm};
  line-height: ${theme.typography.lineHeight.snug};
  color: ${theme.colors.text.secondary};
  margin-top: ${theme.spacing.sm};
`;

export const Seam = styled(motion.div)`
  height: 2px;
  margin-bottom: ${theme.spacing.xl};
  background: ${stitch()};
`;

export const Title = styled(motion.h1)`
  font-size: clamp(2rem, 1.4rem + 2.2vw, 3.25rem);
  white-space: pre-line;
  margin-bottom: ${theme.spacing.lg};
`;

export const Subtitle = styled.p`
  max-width: 46ch;
  font-size: ${theme.typography.fontSize.md};
  line-height: ${theme.typography.lineHeight.relaxed};
  color: ${theme.colors.text.secondary};

  /* doubled selector: it is the last child of its animation wrapper, and the
     global p:last-child rule would otherwise drop this spacing */
  && {
    margin-bottom: ${theme.spacing.xl};
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.md};

  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;

    a {
      width: 100%;
    }
  }
`;

export const Action = ButtonLink;

export const PricesLink = styled.a`
  display: inline-block;
  margin-top: ${theme.spacing.lg};
  color: ${theme.colors.primary.main};
  font-weight: ${theme.typography.fontWeight.medium};
  text-decoration: underline;
  text-underline-offset: 4px;
`;

export const Facts = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, auto);
  justify-content: start;
  gap: ${theme.spacing["2xl"]};
  margin-top: ${theme.spacing["2xl"]};

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing.lg};
  }
`;

export const Fact = styled.div`
  display: flex;
  flex-direction: column;

  dt {
    order: 2;
    max-width: 14ch;
    font-size: ${theme.typography.fontSize.sm};
    line-height: ${theme.typography.lineHeight.snug};
    color: ${theme.colors.text.secondary};
  }

  dd {
    order: 1;
    font-family: ${theme.typography.fontFamily.accent};
    font-size: ${theme.typography.fontSize["3xl"]};
    font-weight: ${theme.typography.fontWeight.semibold};
    line-height: 1.1;
    color: ${theme.colors.text.primary};
  }
`;

export const Figure = styled.figure`
  position: relative;
  aspect-ratio: 4 / 5;

  @media (max-width: ${theme.breakpoints.lg}) {
    max-width: 440px;
    width: 100%;
  }
`;

/* the photo is still: the movement belongs to the words and the seam */
export const Photo = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  box-shadow: 0 40px 60px -36px rgba(42, 29, 23, 0.5);

  img {
    object-fit: cover;
    object-position: center 30%;
  }
`;
