"use client";

import Photo from "@/app/components/sections/Photo";
import Image from "next/image";
import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { Container, Section, ButtonLink } from "@/app/components/ui";
import { useTranslations } from "@/app/i18n";
import { INSTAGRAM_PROFILE_URL } from "@/app/lib/socialLinks";
import {
  CenteredHeader,
  SectionTitle,
  SectionSubtitle,
  CenteredActions,
  darkSurface,
} from "../shared";

const WorksSection = styled(Section)`
  ${darkSurface}
`;

const Header = styled(CenteredHeader)`
  p {
    margin: 0 auto;
  }
`;

const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${theme.spacing["2xl"]};

  /* the middle dress is set lower, like a hem line stepping down */
  li:nth-child(2) {
    margin-top: ${theme.spacing["3xl"]};
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: minmax(0, 1fr);
    max-width: 420px;
    margin: 0 auto;
    gap: ${theme.spacing["2xl"]};

    li:nth-child(2) {
      margin-top: 0;
    }
  }
`;

const Work = styled.li``;

const Caption = styled.p`
  margin-top: ${theme.spacing.lg};
  font-family: ${theme.typography.fontFamily.accent};
  font-size: ${theme.typography.fontSize.xl};
  font-style: italic;
  text-align: center;
  color: var(--ink);
`;

export default function Works() {
  const t = useTranslations();
  const w = t.works;

  return (
    <WorksSection id="works">
      <Container>
        <Header>
          <SectionTitle>{w.title}</SectionTitle>
          <SectionSubtitle>{w.subtitle}</SectionSubtitle>
        </Header>

        <Grid>
          {w.items.map((item) => (
            <Work key={item.label}>
              <Photo>
                <Image
                  src={item.photo}
                  alt={item.photoAlt}
                  fill
                  sizes="(max-width: 1024px) 80vw, 30vw"
                />
              </Photo>
              <Caption>{item.label}</Caption>
            </Work>
          ))}
        </Grid>

        <CenteredActions>
          <ButtonLink
            href={INSTAGRAM_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            $variant="secondary"
          >
            {w.more}
          </ButtonLink>
        </CenteredActions>
      </Container>
    </WorksSection>
  );
}
