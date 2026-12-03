import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { Section, Container } from "@/app/components/ui";
import { stitch, darkSurface, tintSurface } from "@/app/components/sections/shared";

/* ---- Hero ---- */

export const HeroSection = styled.section`
  background-color: ${theme.colors.background.primary};
  padding: 128px 0 ${theme.spacing["4xl"]};

  @media (max-width: ${theme.breakpoints.md}) {
    padding: 104px 0 ${theme.spacing["2xl"]};
  }
`;

export const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: ${theme.spacing["3xl"]};
  align-items: center;

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: minmax(0, 1fr);
    gap: ${theme.spacing["2xl"]};
  }
`;

export const Tagline = styled.p`
  font-family: ${theme.typography.fontFamily.accent};
  font-size: ${theme.typography.fontSize["2xl"]};
  font-style: italic;
  color: ${theme.colors.primary.main};
  margin-bottom: ${theme.spacing.lg};
`;

export const Seam = styled.div`
  width: 120px;
  height: 2px;
  margin-bottom: ${theme.spacing.lg};
  background: ${stitch(theme.colors.accent.main)};
`;

export const Intro = styled.p`
  max-width: 50ch;
  font-size: ${theme.typography.fontSize.md};
  line-height: ${theme.typography.lineHeight.relaxed};
  color: ${theme.colors.text.secondary};
  margin-bottom: ${theme.spacing.xl};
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

export const Facts = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, auto);
  justify-content: start;
  gap: ${theme.spacing["2xl"]};
  margin-top: ${theme.spacing["2xl"]};
  padding-top: ${theme.spacing.lg};
  border-top: 1px solid ${theme.colors.secondary.dark};

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing.lg};
  }
`;

export const Fact = styled.div`
  display: flex;
  flex-direction: column;

  dt {
    order: 2;
    max-width: 12ch;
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

export const HeroPhoto = styled.div`

  @media (max-width: ${theme.breakpoints.lg}) {
    max-width: 420px;
  }
`;

/* ---- Program (dark) ---- */

export const ProgramSection = styled(Section)`
  ${darkSurface}
  scroll-margin-top: 80px;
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

export const Stages = styled.ol`
  display: flex;
  flex-direction: column;
`;

export const Stage = styled.li`
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr);
  gap: ${theme.spacing.lg};
  padding: ${theme.spacing.xl} 0;
  border-top: 1px solid var(--rule);

  &:first-child {
    padding-top: 0;
    border-top: 0;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 48px minmax(0, 1fr);
    gap: ${theme.spacing.md};
  }
`;

export const StageNumber = styled.span`
  font-family: ${theme.typography.fontFamily.accent};
  font-size: ${theme.typography.fontSize["5xl"]};
  font-style: italic;
  line-height: 0.9;
  color: var(--price);

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize["4xl"]};
  }
`;

export const StageTitle = styled.h3`
  margin-bottom: ${theme.spacing.md};
`;

/** List whose markers are short stitches. */
export const StitchList = styled.ul<{ $columns?: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns || 1}, minmax(0, 1fr));
  gap: ${theme.spacing.sm} ${theme.spacing.xl};

  li {
    position: relative;
    padding-left: ${theme.spacing.xl};
    line-height: ${theme.typography.lineHeight.relaxed};
    color: var(--muted);

    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 0.8em;
      width: 17px;
      height: 2px;
      background: ${stitch()};
    }
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

/* ---- For whom (tinted) ---- */

export const ForWhomSection = styled(Section)`
  ${tintSurface}
`;

export const ForWhomGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: ${theme.spacing["4xl"]};
  align-items: center;

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: minmax(0, 1fr);
    gap: ${theme.spacing["2xl"]};
  }
`;

export const ForWhomPhoto = styled.div`

  @media (max-width: ${theme.breakpoints.lg}) {
    order: 2;
    max-width: 420px;
  }
`;

export const Body = styled.div`
  p {
    max-width: 58ch;
    font-size: ${theme.typography.fontSize.md};
    line-height: ${theme.typography.lineHeight.relaxed};
    color: var(--muted);
    margin-bottom: ${theme.spacing.md};
  }

  strong {
    color: var(--ink);
    font-weight: ${theme.typography.fontWeight.semibold};
  }
`;

export const SubTitle = styled.h3`
  margin: ${theme.spacing.xl} 0 ${theme.spacing.md};
`;

/* ---- Results (light) ---- */

export const ResultsSection = styled(Section)`
  background-color: ${theme.colors.background.primary};
`;

export const ResultList = styled.ol`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: ${theme.spacing["2xl"]};
  border-top: 1px solid ${theme.colors.primary.main};

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Result = styled.li`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.lg} 0;
  border-bottom: 1px solid ${theme.colors.secondary.dark};
  font-family: ${theme.typography.fontFamily.heading};
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.semibold};
  line-height: ${theme.typography.lineHeight.snug};
  color: var(--ink);
`;

export const ResultIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border: 1px solid ${theme.colors.accent.main};
  border-radius: ${theme.borderRadius.full};
  color: ${theme.colors.accent.dark};

  svg {
    width: 16px;
    height: 16px;
  }
`;

/* ---- Format & atmosphere (dark) ---- */

export const FormatSection = styled(Section)`
  ${darkSurface}
`;

export const FormatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${theme.spacing["4xl"]};

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: minmax(0, 1fr);
    gap: ${theme.spacing["2xl"]};
  }
`;

export const FormatList = styled.ul`
  border-top: 1px solid var(--price);

  li {
    padding: ${theme.spacing.md} 0;
    border-bottom: 1px solid var(--rule);
    line-height: ${theme.typography.lineHeight.relaxed};
    color: var(--muted);
  }

  strong {
    color: var(--ink);
    font-weight: ${theme.typography.fontWeight.semibold};
  }
`;

/* ---- Closing call to action (tinted) ---- */

export const CtaSection = styled(Section)`
  ${tintSurface}
`;

export const CtaGrid = styled(Container)`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 260px;
  gap: ${theme.spacing["3xl"]};
  align-items: center;
  max-width: 1120px;

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const CtaPhoto = styled.div`

  @media (max-width: ${theme.breakpoints.md}) {
    display: none;
  }
`;
