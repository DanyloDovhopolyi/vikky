"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import styled from "styled-components";
import { MotionConfig, motion } from "motion/react";
import { GlobalStyles } from "@/app/styles/GlobalStyles";
import { theme } from "@/app/styles/theme";
import { useTranslations } from "@/app/i18n";
import Header from "../Header";
import Footer from "../Footer";
import ContactBar, { BarSpacer, hasOwnBar } from "../ContactBar";

/* Off-screen until a keyboard user tabs to it, then the first thing they see. */
const SkipLink = styled.a`
  position: fixed;
  top: ${theme.spacing.sm};
  left: ${theme.spacing.sm};
  z-index: ${theme.zIndex.tooltip};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  background-color: ${theme.colors.primary.main};
  color: ${theme.colors.white};
  border-radius: ${theme.borderRadius.sm};
  transform: translateY(-200%);

  &:focus-visible {
    transform: translateY(0);
    color: ${theme.colors.white};
  }
`;

// Each page mounts its own shell. The first one arrives as HTML and must show
// at once; shells mounted by client-side navigation fade their page in.
let hasMounted = false;

/** Chrome shared by every page: header, footer and the mobile contact bar. */
export default function PageShell({ children }: { children: React.ReactNode }) {
  const [animateIn] = useState(() => hasMounted);
  const t = useTranslations();
  const pathname = usePathname();

  useEffect(() => {
    hasMounted = true;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <GlobalStyles />
      <SkipLink href="#main">{t.nav.skipToContent}</SkipLink>
      <Header />
      <motion.main
        id="main"
        tabIndex={-1}
        initial={animateIn ? { opacity: 0, y: 10 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>
      <Footer />
      {!hasOwnBar(pathname) && <BarSpacer />}
      <ContactBar />
    </MotionConfig>
  );
}
