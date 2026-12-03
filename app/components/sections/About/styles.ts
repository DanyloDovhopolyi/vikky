import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { Section, H2, Paragraph, Lead } from "@/app/components/ui";

export const AboutSection = styled(Section)`
  background-color: ${theme.colors.background.secondary};
  position: relative;
  overflow: hidden;
`;

export const AboutContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: ${theme.spacing["3xl"]};
  align-items: center;

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing["2xl"]};
  }
`;

export const ImageWrapper = styled.div`
  position: relative;

  @media (max-width: ${theme.breakpoints.lg}) {
    max-width: 500px;
    margin: 0 auto;
  }
`;

export const MainImage = styled.div`
  position: relative;
  aspect-ratio: 4/5;

  overflow: hidden;
  box-shadow: 0 32px 48px -32px rgba(42, 29, 23, 0.45);

  img {
    object-fit: cover;
  }
`;

export const FloatingAccent = styled.div`
  position: absolute;
  bottom: -20px;
  right: -20px;
  width: 150px;
  height: 150px;
  background-color: ${theme.colors.primary.main};
  border-radius: ${theme.borderRadius.lg};
  z-index: -1;

  @media (max-width: ${theme.breakpoints.md}) {
    width: 100px;
    height: 100px;
    bottom: -10px;
    right: -10px;
  }
`;

export const ContentWrapper = styled.div``;

export const Title = styled(H2)`
  margin-bottom: ${theme.spacing.lg};
`;

export const LeadText = styled(Lead)`
  margin-bottom: ${theme.spacing.xl};
  color: ${theme.colors.text.secondary};
`;

export const Description = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

export const DescParagraph = styled(Paragraph)`
  color: ${theme.colors.text.secondary};
  line-height: ${theme.typography.lineHeight.relaxed};
  white-space: pre-line;
`;

export const Signature = styled.div`
  margin-top: ${theme.spacing.xl};
  padding-top: ${theme.spacing.xl};
  border-top: 1px solid ${theme.colors.secondary.dark};
`;

export const SignatureText = styled.span`
  font-family: ${theme.typography.fontFamily.accent};
  font-size: ${theme.typography.fontSize.xl};
  font-style: italic;
  color: ${theme.colors.primary.main};
`;

export const MoreStory = styled.details`
  margin-top: ${theme.spacing.md};

  summary {
    display: inline-flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    color: ${theme.colors.primary.main};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    list-style: none;
    text-decoration: underline;
    text-underline-offset: 4px;
    margin-bottom: ${theme.spacing.md};

    &::-webkit-details-marker {
      display: none;
    }
  }

  &[open] summary {
    display: none;
  }
`;

export const PrinciplesTitle = styled.h3`
  margin: ${theme.spacing["3xl"]} 0 ${theme.spacing.lg};

  @media (max-width: ${theme.breakpoints.md}) {
    margin-top: ${theme.spacing["2xl"]};
  }
`;

export const Principles = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${theme.spacing.xl};

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
    gap: 0;
  }
`;

export const Principle = styled.li`
  padding-top: ${theme.spacing.md};
  border-top: 1px solid ${theme.colors.primary.main};

  @media (max-width: ${theme.breakpoints.sm}) {
    padding-bottom: ${theme.spacing.lg};
  }

  h4 {
    font-size: ${theme.typography.fontSize.xl};
    margin-bottom: ${theme.spacing.sm};
  }

  p {
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};
    line-height: ${theme.typography.lineHeight.relaxed};
  }
`;
