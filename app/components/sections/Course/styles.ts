import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { Section, H2 } from "@/app/components/ui";

export const CourseSection = styled(Section)`
  background-color: ${theme.colors.background.secondary};
  position: relative;
  overflow: hidden;
`;

export const CourseContainer = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: ${theme.spacing["3xl"]};
  align-items: center;

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing["2xl"]};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing.xl};
  }
`;

export const ImageWrapper = styled.div`
  position: relative;

  @media (max-width: ${theme.breakpoints.lg}) {
    order: 2;
    max-width: 100%;
    margin: 0 auto ${theme.spacing.xl};
  }
`;

export const ImageGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${theme.spacing.md};

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: 0;
  }
`;

export const ImageCard = styled.div<{ $aspectRatio?: string }>`
  position: relative;
  aspect-ratio: ${({ $aspectRatio }) => $aspectRatio || "4/5"};

  overflow: hidden;
  box-shadow: 0 32px 48px -32px rgba(42, 29, 23, 0.45);

  &:nth-child(2) {
    margin-top: ${theme.spacing["3xl"]};

    @media (max-width: ${theme.breakpoints.lg}) {
      display: none;
    }
  }

  img {
    object-fit: cover;
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    max-width: 100%;
    aspect-ratio: 16/9;
  }
`;

export const ContentWrapper = styled.div`

  @media (max-width: ${theme.breakpoints.lg}) {
    order: 1;
    text-align: center;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: 0 ${theme.spacing.sm};
  }
`;

export const Title = styled(H2)`
  margin-bottom: ${theme.spacing.lg};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize["2xl"]};
    margin-bottom: ${theme.spacing.md};
  }
`;

export const Subtitle = styled.p`
  font-family: ${theme.typography.fontFamily.accent};
  font-size: ${theme.typography.fontSize["2xl"]};
  font-style: italic;
  color: ${theme.colors.text.primary};
  font-weight: ${theme.typography.fontWeight.medium};
  margin-bottom: ${theme.spacing.md};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.lg};
  }
`;

export const Description = styled.p`
  font-size: ${theme.typography.fontSize.base};
  color: ${theme.colors.text.secondary};
  line-height: ${theme.typography.lineHeight.relaxed};
  margin-bottom: ${theme.spacing.xl};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.sm};
    margin-bottom: ${theme.spacing.lg};
  }
`;

export const FeaturesList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.xl};

  @media (max-width: ${theme.breakpoints.lg}) {
    align-items: center;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    align-items: flex-start;
    width: 100%;
  }
`;

export const FeatureItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: ${theme.spacing.md};
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.base};
  width: 100%;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.sm};
    gap: ${theme.spacing.sm};
    align-items: center;
  }
`;

export const FeatureIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background-color: transparent;
  color: ${theme.colors.primary.main};
  border: 1px solid ${theme.colors.primary.main};
  border-radius: ${theme.borderRadius.full};
  flex-shrink: 0;

  svg {
    width: 16px;
    height: 16px;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    width: 24px;
    height: 24px;

    svg {
      width: 14px;
      height: 14px;
    }
  }
`;

export const ButtonWrapper = styled.div`
  display: flex;
  gap: ${theme.spacing.md};

  @media (max-width: ${theme.breakpoints.lg}) {
    justify-content: center;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.spacing.sm};
    width: 100%;

    a,
    button {
      width: 100%;
    }
  }
`;
