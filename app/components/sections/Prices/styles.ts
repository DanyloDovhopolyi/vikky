import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { Section } from "@/app/components/ui";
import { stitch } from "../shared";

export const PricesSection = styled(Section)<{ $full?: boolean }>`
  background-color: ${theme.colors.background.primary};

  /* the full page starts under the fixed header */
  ${({ $full }) =>
    $full &&
    `
    padding-top: 128px;

    @media (max-width: ${theme.breakpoints.md}) {
      padding-top: 104px;
    }
  `}
`;

export const FullLink = styled.p`
  margin-top: ${theme.spacing.lg};

  a {
    color: ${theme.colors.primary.main};
    font-weight: ${theme.typography.fontWeight.medium};
    text-decoration: underline;
    text-underline-offset: 4px;
  }
`;

export const AsidePhoto = styled.div`
  max-width: 340px;
  margin-top: ${theme.spacing["2xl"]};

  @media (max-width: ${theme.breakpoints.lg}) {
    display: none;
  }
`;

export const Groups = styled.div<{ $full?: boolean }>`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${theme.spacing["2xl"]};
  align-items: start;

  /* the full list runs in two columns on wide screens */
  ${({ $full }) =>
    $full &&
    `
    @media (min-width: 1200px) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: ${theme.spacing["2xl"]};

    }
  `}
`;

export const GroupTitle = styled.h3`
  color: ${theme.colors.primary.main};
  padding-bottom: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.sm};
  border-bottom: 1px solid ${theme.colors.primary.main};
`;

export const Row = styled.div`
  display: flex;
  align-items: baseline;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.sm} 0;
`;

export const Name = styled.span`
  color: var(--ink);
  line-height: ${theme.typography.lineHeight.snug};
`;

/* stitch leader between the item and its price */
export const Leader = styled.span`
  flex: 1;
  min-width: ${theme.spacing.lg};
  height: 1px;
  background: ${stitch(theme.colors.text.light)};
  opacity: 0.6;
`;

export const Price = styled.span`
  flex-shrink: 0;
  font-family: ${theme.typography.fontFamily.accent};
  font-size: ${theme.typography.fontSize.xl};
  font-style: italic;
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.primary.main};
  white-space: nowrap;
`;
