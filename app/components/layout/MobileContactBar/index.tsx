"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import styled from "styled-components";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { theme } from "@/app/styles/theme";
import { ButtonLink } from "@/app/components/ui";
import { useTranslations } from "@/app/i18n";
import { TELEGRAM_CHAT_URL, PHONE_TEL } from "@/app/lib/socialLinks";
import { PhoneIcon, TelegramIcon } from "@/app/images/icons";

const Bar = styled(motion.div)`
  display: none;

  @media (max-width: ${theme.breakpoints.lg}) {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: ${theme.zIndex.sticky};
    display: grid;
    grid-template-columns: 1fr auto;
    gap: ${theme.spacing.sm};
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    padding-bottom: calc(${theme.spacing.sm} + env(safe-area-inset-bottom));
    background-color: ${theme.colors.background.primary};
    border-top: 1px solid ${theme.colors.secondary.dark};

    a {
      padding-top: ${theme.spacing.md};
      padding-bottom: ${theme.spacing.md};
    }

    svg {
      width: 18px;
      height: 18px;
    }
  }
`;

export default function MobileContactBar() {
  const t = useTranslations();
  const { scrollY } = useScroll();
  // The home hero already has both buttons; there the bar arrives once the
  // hero scrolls away. Inner pages show it from the start.
  const waitsForHero = usePathname() === "/";
  const [pastHero, setPastHero] = useState(false);
  const shown = !waitsForHero || pastHero;

  useMotionValueEvent(scrollY, "change", (y) => {
    setPastHero(y > window.innerHeight * 0.6);
  });

  return (
    <Bar
      data-mobile-contact-bar=""
      inert={!shown}
      initial={false}
      animate={{ y: shown ? 0 : "110%" }}
      transition={{ type: "spring", bounce: 0.15, visualDuration: 0.35 }}
    >
      <ButtonLink href={TELEGRAM_CHAT_URL} target="_blank" rel="noopener noreferrer">
        <TelegramIcon aria-hidden="true" />
        {t.mobileBar.write}
      </ButtonLink>
      <ButtonLink href={PHONE_TEL} $variant="outline" aria-label={t.mobileBar.call}>
        <PhoneIcon aria-hidden="true" />
      </ButtonLink>
    </Bar>
  );
}
