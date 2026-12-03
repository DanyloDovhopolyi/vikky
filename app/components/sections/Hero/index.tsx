"use client";

import Image from "next/image";
import { useReducedMotion, type Variants } from "motion/react";
import { useTranslations } from "@/app/i18n";
import {
  HeroSection,
  HeroGrid,
  Copy,
  Rise,
  Brand,
  Logo,
  Tagline,
  Place,
  Seam,
  Title,
  Subtitle,
  Actions,
  Action,
  PricesLink,
  Facts,
  Fact,
  Figure,
  Photo,
} from "./styles";

const ease = [0.22, 1, 0.36, 1] as const;
const sewEase = [0.65, 0, 0.35, 1] as const;

/*
 * The one orchestrated moment of the site, in the order a piece is made:
 * the emblem opens like a hoop, the seam is sewn across, the words follow it,
 * and the words follow it.
 */
const emblem: Variants = {
  hidden: { clipPath: "circle(0% at 50% 50%)", rotate: -14 },
  shown: {
    clipPath: "circle(71% at 50% 50%)",
    rotate: 0,
    transition: { duration: 1, ease },
  },
};

const seam: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  shown: {
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: 1.1, ease: sewEase, delay: 0.35 },
  },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 14 },
  shown: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease, delay: 0.2 + i * 0.09 },
  }),
};

export default function Hero() {
  const t = useTranslations();
  const h = t.hero;
  const reduceMotion = useReducedMotion();

  return (
    <HeroSection
      id="hero"
      initial={reduceMotion ? false : "hidden"}
      animate="shown"
    >
      <HeroGrid>
        <Copy>
          <Brand>
            <Logo variants={emblem}>
              <Image
                src="/images/logo-badge.png"
                alt={h.logoAlt}
                width={864}
                height={864}
                priority
                sizes="(max-width: 640px) 136px, 220px"
              />
            </Logo>
            <Rise variants={rise} custom={0}>
              <Tagline>{h.tagline}</Tagline>
              <Place>{h.place}</Place>
            </Rise>
          </Brand>
          <Seam aria-hidden="true" variants={seam} />
          <Title variants={rise} custom={2}>
            {h.title}
          </Title>
          <Rise variants={rise} custom={3}>
            <Subtitle>{h.subtitle}</Subtitle>
          </Rise>
          <Rise variants={rise} custom={4}>
            <Actions>
              <Action href="#services" $size="lg">
                {h.orderBtn}
              </Action>
              <Action href="#course" $size="lg" $variant="outline">
                {h.courseBtn}
              </Action>
            </Actions>
            <PricesLink href="#prices">{h.pricesLink}</PricesLink>
          </Rise>
          <Rise variants={rise} custom={5}>
            <Facts>
              {h.facts.map((fact) => (
                <Fact key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </Fact>
              ))}
            </Facts>
          </Rise>
        </Copy>

        <Figure>
          <Photo>
            <Image
              src="/images/hero-coat.jpg"
              alt={h.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 440px, 40vw"
            />
          </Photo>
        </Figure>
      </HeroGrid>
    </HeroSection>
  );
}
