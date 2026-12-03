"use client";

import Photo from "@/app/components/sections/Photo";
import Image from "next/image";
import type { Variants } from "motion/react";

import { Container, ButtonLink } from "@/app/components/ui";
import { useTranslations } from "@/app/i18n";
import { TELEGRAM_CHAT_URL } from "@/app/lib/socialLinks";
import {
  Split,
  Aside,
  SectionTitle,
  SectionSubtitle,
} from "../shared";
import {
  ServicesSection,
  Collage,
  ServiceList,
  ServiceItem,
  ServiceTitle,
  ServiceText,
  ServicePrice,
  SeamTitle,
  SeamWrap,
  Seam,
  SeamLine,
  SeamStep,
  SeamMarker,
  SeamText,
} from "./styles";

const sewEase = [0.65, 0, 0.35, 1] as const;
const SEW = 1.3;

/* The thread is sewn through the steps; each marker is stitched on as it passes. */
const sewAcross: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  shown: {
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: SEW, ease: sewEase },
  },
};

const sewDown: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)" },
  shown: {
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: SEW, ease: sewEase },
  },
};

const step: Variants = {
  hidden: { opacity: 0, y: 10 },
  shown: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.28 },
  }),
};

const marker: Variants = {
  hidden: { scale: 0.4 },
  shown: (i: number) => ({
    scale: 1,
    transition: {
      type: "spring",
      bounce: 0.45,
      visualDuration: 0.4,
      delay: 0.1 + i * 0.28,
    },
  }),
};

export default function Services() {
  const t = useTranslations();
  const s = t.services;

  return (
    <ServicesSection id="services">
      <Container>
        <Split>
          <Aside>
            <SectionTitle>{s.title}</SectionTitle>
            <SectionSubtitle>{s.subtitle}</SectionSubtitle>
            <ButtonLink
              href={TELEGRAM_CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              $size="lg"
              $variant="secondary"
            >
              {s.cta}
            </ButtonLink>
            <Collage>
              <Photo>
                <Image
                  src="/images/instagram/preview5.jpg"
                  alt={s.photoAlt1}
                  fill
                  sizes="(max-width: 1024px) 50vw, 15vw"
                />
              </Photo>
              <Photo>
                <Image
                  src="/images/instagram/preview1.jpg"
                  alt={s.photoAlt2}
                  fill
                  sizes="(max-width: 1024px) 50vw, 15vw"
                  style={{ objectPosition: "center 35%" }}
                />
              </Photo>
            </Collage>
          </Aside>

          <ServiceList>
            {s.items.map((item) => (
              <ServiceItem key={item.title}>
                <ServiceTitle>{item.title}</ServiceTitle>
                <ServiceText>{item.description}</ServiceText>
                {item.price && <ServicePrice>{item.price}</ServicePrice>}
              </ServiceItem>
            ))}
          </ServiceList>
        </Split>

        <SeamTitle>{s.stepsTitle}</SeamTitle>
        <SeamWrap
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.35 }}
        >
          <SeamLine aria-hidden="true" variants={sewAcross} />
          <SeamLine aria-hidden="true" $vertical variants={sewDown} />
          <Seam>
          {s.steps.map((item, index) => (
            <SeamStep key={item.title} variants={step} custom={index}>
              <SeamMarker aria-hidden="true" variants={marker} custom={index}>
                {index + 1}
              </SeamMarker>
              <ServiceTitle>{item.title}</ServiceTitle>
              <SeamText>{item.description}</SeamText>
            </SeamStep>
          ))}
          </Seam>
        </SeamWrap>
      </Container>
    </ServicesSection>
  );
}
