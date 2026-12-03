"use client";

import Photo from "@/app/components/sections/Photo";
import Image from "next/image";
import Link from "next/link";

import { Container, ButtonLink } from "@/app/components/ui";
import { useTranslations } from "@/app/i18n";
import { TELEGRAM_CHAT_URL } from "@/app/lib/socialLinks";
import {
  Split,
  Aside,
  SectionTitle,
  SectionSubtitle,
  PageTitle,
} from "../shared";
import { Breadcrumbs } from "@/app/components/layout";
import {
  PricesSection,
  AsidePhoto,
  Groups,
  GroupTitle,
  Row,
  Name,
  Leader,
  Price,
  FullLink,
} from "./styles";

type PricesProps = {
  /** Full price list page: page heading, breadcrumbs and the size chart. */
  full?: boolean;
};

export default function Prices({ full = false }: PricesProps) {
  const t = useTranslations();
  const p = t.prices;

  return (
    <PricesSection id="prices" $full={full}>
      <Container>
        {full && <Breadcrumbs current={t.pricesPage.breadcrumb} />}
        <Split>
          <Aside>
            {full ? (
              <PageTitle>{t.pricesPage.title}</PageTitle>
            ) : (
              <SectionTitle>{p.title}</SectionTitle>
            )}
            <SectionSubtitle>{p.subtitle}</SectionSubtitle>
            <ButtonLink
              href={TELEGRAM_CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              $size="lg"
            >
              {p.cta}
            </ButtonLink>
            <FullLink>
              {full ? (
                <Link href="/sizes">{p.sizesLink}</Link>
              ) : (
                <Link href="/prices">{p.fullLink}</Link>
              )}
            </FullLink>
            <AsidePhoto>
              <Photo $ratio="3 / 4">
                <Image
                  src="/images/course-details1.jpg"
                  alt={p.photoAlt}
                  fill
                  sizes="(max-width: 1024px) 80vw, 30vw"
                />
              </Photo>
            </AsidePhoto>
          </Aside>

          <Groups $full={full}>
            {(full ? p.groups : [p.featured]).map((group) => (
              <div key={group.title}>
                <GroupTitle>{group.title}</GroupTitle>
                {group.items.map((item) => (
                  <Row key={item.name}>
                    <Name>{item.name}</Name>
                    <Leader aria-hidden="true" />
                    <Price>{item.price}</Price>
                  </Row>
                ))}
              </div>
            ))}
          </Groups>
        </Split>
      </Container>
    </PricesSection>
  );
}
