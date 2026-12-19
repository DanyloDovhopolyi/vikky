"use client";

import { usePathname } from "next/navigation";
import styled from "styled-components";
import { motion } from "motion/react";
import { theme } from "@/app/styles/theme";
import ContactButtons from "../ContactButtons";
import { useScrolledPast } from "@/app/lib/useScrolledPast";

const Bar = styled(motion.div)`
  position: fixed;
  inset: auto 0 0;
  z-index: ${theme.zIndex.sticky};
  padding-bottom: env(safe-area-inset-bottom);
  background-color: ${theme.colors.brand.cream};
  border-top: 1px solid ${theme.colors.brand.powder};

  @media (min-width: ${theme.breakpoints.lg}) {
    display: none;
  }
`;

/** Keeps the end of the page clear of the fixed bar. */
export const BarSpacer = styled.div`
  height: calc(61px + env(safe-area-inset-bottom));

  @media (min-width: ${theme.breakpoints.lg}) {
    display: none;
  }
`;

/** Pages with their own sticky action bar (a look, the cart) hide this one. */
export const hasOwnBar = (path: string) =>
  path === "/cart" || /^\/looks\/[^/]+\/[^/]+/.test(path);

/**
 * Mobile bottom bar: Instagram · Telegram · Подзвонити. On the home page it
 * slides in once the full-screen hero has scrolled away.
 */
export default function ContactBar() {
  const pathname = usePathname();
  const waitsForHero = pathname === "/";
  const pastHero = useScrolledPast(0.6);

  if (hasOwnBar(pathname)) return null;
  const shown = !waitsForHero || pastHero;

  return (
    <Bar
      inert={!shown}
      initial={false}
      animate={{ y: shown ? 0 : "110%" }}
      transition={{ type: "spring", bounce: 0, visualDuration: 0.3 }}
    >
      <ContactButtons compact />
    </Bar>
  );
}
