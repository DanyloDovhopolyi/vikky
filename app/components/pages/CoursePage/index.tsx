"use client";

import Photo from "@/app/components/sections/Photo";
import Image from "next/image";
import { Container, ButtonLink } from "@/app/components/ui";
import { Breadcrumbs } from "@/app/components/layout";
import { Faq } from "@/app/components/sections";
import {
  Split,
  Aside,
  SectionTitle,
  SectionSubtitle,
  PageTitle,
} from "@/app/components/sections/shared";
import { CheckIcon } from "@/app/images/icons";
import { useTranslations } from "@/app/i18n";
import { TELEGRAM_CHAT_URL, PHONE_TEL } from "@/app/lib/socialLinks";
import {
  HeroSection,
  HeroGrid,
  Tagline,
  Seam,
  Intro,
  Actions,
  Facts,
  Fact,
  HeroPhoto,
  ProgramSection,
  Collage,
  Stages,
  Stage,
  StageNumber,
  StageTitle,
  StitchList,
  ForWhomSection,
  ForWhomGrid,
  ForWhomPhoto,
  Body,
  SubTitle,
  ResultsSection,
  ResultList,
  Result,
  ResultIcon,
  FormatSection,
  FormatGrid,
  FormatList,
  CtaSection,
  CtaGrid,
  CtaPhoto,
} from "./styles";

type RichLine = { text: string; emphasis?: string; end?: string };

function Rich({ line }: { line: RichLine }) {
  return (
    <>
      {line.text}
      {line.emphasis && <strong>{line.emphasis}</strong>}
      {line.end}
    </>
  );
}

export default function CoursePage() {
  const t = useTranslations();
  const c = t.course;
  const d = c.details;
  const page = t.coursePage;

  const telegramProps = {
    href: TELEGRAM_CHAT_URL,
    target: "_blank",
    rel: "noopener noreferrer",
  } as const;

  return (
    <>
      <HeroSection>
        <Container>
          <Breadcrumbs current={page.breadcrumb} />
          <HeroGrid>
            <div>
              <PageTitle>{d.title}</PageTitle>
              <Tagline>{d.tagline}</Tagline>
              <Seam aria-hidden="true" />
              <Intro>{d.intro}</Intro>
              <Actions>
                <ButtonLink {...telegramProps} $size="lg">
                  {c.registerBtn}
                </ButtonLink>
                <ButtonLink href="#program" $size="lg" $variant="outline">
                  {page.programBtn}
                </ButtonLink>
              </Actions>
              <Facts>
                {page.facts.map((fact) => (
                  <Fact key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </Fact>
                ))}
              </Facts>
            </div>
            <HeroPhoto>
              <Photo>
                <Image
                  src="/images/course-logo1.jpg"
                  alt={page.heroPhotoAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 420px, 40vw"
                />
              </Photo>
            </HeroPhoto>
          </HeroGrid>
        </Container>
      </HeroSection>

      <ProgramSection id="program">
        <Container>
          <Split>
            <Aside>
              <SectionTitle>{page.programTitle}</SectionTitle>
              <SectionSubtitle>{page.programSubtitle}</SectionSubtitle>
              <Collage>
                <Photo>
                  <Image
                    src="/images/course-details2.jpg"
                    alt={page.programPhotoAlt1}
                    fill
                    sizes="(max-width: 1024px) 45vw, 15vw"
                  />
                </Photo>
                <Photo>
                  <Image
                    src="/images/course-details3.jpg"
                    alt={page.programPhotoAlt2}
                    fill
                    sizes="(max-width: 1024px) 45vw, 15vw"
                  />
                </Photo>
              </Collage>
            </Aside>

            <Stages>
              {d.whatYouLearn.sections.map((stage, i) => (
                <Stage key={stage.title}>
                  <StageNumber aria-hidden="true">{i + 1}</StageNumber>
                  <div>
                    <StageTitle>{stage.title}</StageTitle>
                    <StitchList>
                      {stage.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </StitchList>
                  </div>
                </Stage>
              ))}
            </Stages>
          </Split>
        </Container>
      </ProgramSection>

      <ForWhomSection>
        <Container>
          <ForWhomGrid>
            <ForWhomPhoto>
              <Photo $ratio="3 / 4">
                <Image
                  src="/images/course-details1.jpg"
                  alt={page.forWhomPhotoAlt}
                  fill
                  sizes="(max-width: 1024px) 420px, 35vw"
                />
              </Photo>
            </ForWhomPhoto>
            <Body>
              <SectionTitle>{d.forWhom.title}</SectionTitle>
              {d.forWhom.intro.map((line, i) => (
                <p key={i}>
                  <Rich line={line} />
                </p>
              ))}
              <SubTitle>{d.forWhom.additional.title}</SubTitle>
              <StitchList>
                {d.forWhom.additional.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </StitchList>
            </Body>
          </ForWhomGrid>
        </Container>
      </ForWhomSection>

      <ResultsSection>
        <Container>
          <Split>
            <Aside>
              <SectionTitle>{d.results.title}</SectionTitle>
            </Aside>
            <ResultList>
              {d.results.items.map((item) => (
                <Result key={item}>
                  <ResultIcon aria-hidden="true">
                    <CheckIcon />
                  </ResultIcon>
                  {item}
                </Result>
              ))}
            </ResultList>
          </Split>
        </Container>
      </ResultsSection>

      <FormatSection>
        <Container>
          <FormatGrid>
            {[d.format, d.atmosphere].map((block) => (
              <div key={block.title}>
                <SectionTitle>{block.title}</SectionTitle>
                <FormatList>
                  {block.items.map((line, i) => (
                    <li key={i}>
                      <Rich line={line} />
                    </li>
                  ))}
                </FormatList>
              </div>
            ))}
          </FormatGrid>
        </Container>
      </FormatSection>

      <Faq />

      <CtaSection>
        <CtaGrid>
          <Body>
            <SectionTitle>{d.cta.title}</SectionTitle>
            <p>{d.cta.description}</p>
            <Actions>
              <ButtonLink {...telegramProps} $size="lg">
                {d.cta.button}
              </ButtonLink>
              <ButtonLink href={PHONE_TEL} $size="lg" $variant="outline">
                {page.callLabel}
              </ButtonLink>
            </Actions>
          </Body>
          <CtaPhoto>
            <Photo $ratio="3 / 4">
              <Image
                src="/images/course-logo.jpg"
                alt=""
                fill
                sizes="280px"
              />
            </Photo>
          </CtaPhoto>
        </CtaGrid>
      </CtaSection>
    </>
  );
}
