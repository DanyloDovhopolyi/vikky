import styled from "styled-components";
import { motion } from "motion/react";
import { theme } from "@/app/styles/theme";
import { Section } from "@/app/components/ui";
import { stitch, darkSurface } from "../shared";

export const ServicesSection = styled(Section)`
  ${darkSurface}
`;

export const Collage = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${theme.spacing.lg};
  margin-top: ${theme.spacing["2xl"]};

  figure:nth-child(2) {
    margin-top: ${theme.spacing["2xl"]};
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    max-width: 520px;
  }
`;

export const ServiceList = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: ${theme.spacing["2xl"]};

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

export const ServiceItem = styled.li`
  padding: ${theme.spacing.lg} 0 ${theme.spacing.xl};
  border-top: 1px solid var(--rule);
`;

export const ServiceTitle = styled.h3`
  margin-bottom: ${theme.spacing.sm};
`;

export const ServiceText = styled.p`
  color: var(--muted);
  line-height: ${theme.typography.lineHeight.relaxed};
`;

export const ServicePrice = styled.p`
  margin-top: ${theme.spacing.sm};
  font-family: ${theme.typography.fontFamily.accent};
  font-size: ${theme.typography.fontSize.xl};
  font-style: italic;
  font-weight: ${theme.typography.fontWeight.semibold};
  color: var(--price);
`;

/* ---- The seam: order steps joined by a stitch line ---- */

export const SeamTitle = styled.h3`
  margin: ${theme.spacing["4xl"]} 0 ${theme.spacing["2xl"]};

  @media (max-width: ${theme.breakpoints.md}) {
    margin-top: ${theme.spacing["3xl"]};
  }
`;

const DOT = 56;

export const SeamWrap = styled(motion.div)`
  position: relative;
`;

export const Seam = styled.ol`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${theme.spacing.xl};

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

/* the thread joining the steps: across on wide screens, down on phones */
export const SeamLine = styled(motion.span)<{ $vertical?: boolean }>`
  position: absolute;
  pointer-events: none;

  ${({ $vertical }) =>
    $vertical
      ? `
    display: none;
    top: ${DOT / 2}px;
    bottom: ${DOT / 2}px;
    left: ${DOT / 2 - 1}px;
    width: 2px;
    background: repeating-linear-gradient(180deg, var(--price) 0 7px, transparent 7px 12px);

    @media (max-width: ${theme.breakpoints.md}) {
      display: block;
    }
  `
      : `
    top: ${DOT / 2 - 1}px;
    left: ${DOT / 2}px;
    right: 12%;
    height: 2px;
    background: ${stitch()};

    @media (max-width: ${theme.breakpoints.md}) {
      display: none;
    }
  `}
`;

export const SeamStep = styled(motion.li)`
  position: relative;

  @media (max-width: ${theme.breakpoints.md}) {
    display: grid;
    grid-template-columns: ${DOT}px 1fr;
    column-gap: ${theme.spacing.lg};
    align-items: start;
  }
`;

export const SeamMarker = styled(motion.span)`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${DOT}px;
  height: ${DOT}px;
  margin-bottom: ${theme.spacing.lg};
  border-radius: ${theme.borderRadius.full};
  border: 2px solid var(--price);
  background-color: var(--surface);
  color: var(--price);
  font-family: ${theme.typography.fontFamily.accent};
  font-size: ${theme.typography.fontSize["2xl"]};
  font-style: italic;
  line-height: 1;

  @media (max-width: ${theme.breakpoints.md}) {
    grid-row: span 2;
    margin-bottom: 0;
  }
`;

export const SeamText = styled.p`
  max-width: 28ch;
  color: var(--muted);
  line-height: ${theme.typography.lineHeight.relaxed};
`;
