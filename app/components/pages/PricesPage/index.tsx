"use client";

import Link from "next/link";
import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { Container, Section, ButtonLink } from "@/app/components/ui";
import { Prices, Faq, Contacts } from "@/app/components/sections";
import {
  SectionTitle,
  darkSurface,
  stitch,
} from "@/app/components/sections/shared";
import { useTranslations } from "@/app/i18n";

const Band = styled(Section)`
  ${darkSurface}
`;

const BandInner = styled(Container)`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: ${theme.spacing["2xl"]};
  align-items: center;

  &::before {
    content: "";
    grid-column: 1 / -1;
    height: 2px;
    background: ${stitch()};
  }

  p {
    max-width: 56ch;
    font-size: ${theme.typography.fontSize.md};
    line-height: ${theme.typography.lineHeight.relaxed};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: minmax(0, 1fr);
    gap: ${theme.spacing.lg};

    a {
      width: 100%;
    }
  }
`;

export default function PricesPage() {
  const t = useTranslations();
  const band = t.pricesPage.courseBand;

  return (
    <>
      <Prices full />

      <Band>
        <BandInner>
          <div>
            <SectionTitle>{band.title}</SectionTitle>
            <p>{band.text}</p>
          </div>
          <ButtonLink as={Link} href="/course" $size="lg" $variant="secondary">
            {band.button}
          </ButtonLink>
        </BandInner>
      </Band>

      <Faq />
      <Contacts />
    </>
  );
}
