"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styled, { css } from "styled-components";
import { AnimatePresence, motion } from "motion/react";
import { theme } from "@/app/styles/theme";
import { useCartCount } from "@/app/lib/cart";
import { useScrolledPast } from "@/app/lib/useScrolledPast";
import MenuSheet from "../MenuSheet";

const Bar = styled.header<{ $overHero: boolean }>`
  position: fixed;
  inset: 0 0 auto;
  z-index: ${theme.zIndex.sticky};
  /* viewport-fit=cover: keep clear of the notch in landscape and of the
     status bar where a browser draws the page under it. */
  height: calc(var(--header-h) + env(safe-area-inset-top));
  display: grid;
  grid-template-columns: ${theme.touch.min} 1fr ${theme.touch.min};
  align-items: center;
  padding: env(safe-area-inset-top) max(${theme.spacing.sm}, env(safe-area-inset-right)) 0
    max(${theme.spacing.sm}, env(safe-area-inset-left));
  transition:
    background-color ${theme.transitions.normal},
    border-color ${theme.transitions.normal},
    color ${theme.transitions.normal};

  ${({ $overHero }) =>
    $overHero
      ? css`
          color: ${theme.colors.brand.cream};
          background-color: transparent;
          border-bottom: 1px solid transparent;
        `
      : css`
          color: ${theme.colors.brand.chocolate};
          background-color: ${theme.colors.brand.cream};
          border-bottom: 1px solid ${theme.colors.brand.powder};
        `}
`;

const IconButton = styled.button`
  position: relative;
  width: ${theme.touch.min};
  height: ${theme.touch.min};
  display: grid;
  place-items: center;
  color: inherit;
  border-radius: ${theme.borderRadius.sm};

  &:hover {
    color: inherit;
  }
`;

const Wordmark = styled(Link)`
  justify-self: center;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-family: ${theme.typography.fontFamily.accent};
  font-size: 1.375rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  color: inherit;

  &:hover {
    color: inherit;
  }
`;

const Badge = styled(motion.span)`
  position: absolute;
  top: 6px;
  right: 4px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  display: grid;
  place-items: center;
  font-size: 0.6875rem;
  font-weight: 600;
  line-height: 1;
  color: ${theme.colors.brand.cream};
  background-color: ${theme.colors.brand.rose};
  border-radius: ${theme.borderRadius.full};
`;

/* Burger drawn as two hairlines of unequal length, like a tailor's chalk mark. */
function BurgerIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 8h18M3 16h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 8h14l-1 12H6L5 8Zm4 0V6.5a3 3 0 0 1 6 0V8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Burger · wordmark · cart. Transparent over the home hero, cream elsewhere.
 * The menu itself is a native modal <dialog> (MenuSheet).
 */
export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const count = useCartCount();
  const menuRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const pastHero = useScrolledPast(1, 80);

  const overHero = isHome && !pastHero;

  return (
    <>
      <Bar $overHero={overHero}>
        <IconButton
          type="button"
          aria-label="Меню"
          aria-expanded={menuOpen}
          aria-controls="menu-sheet"
          onClick={() => {
            menuRef.current?.showModal();
            setMenuOpen(true);
          }}
        >
          <BurgerIcon />
        </IconButton>

        <Wordmark href="/" aria-label="Vikky Doch, на головну">
          Vikky Doch
        </Wordmark>

        <IconButton
          as={Link}
          href="/cart"
          aria-label={count ? `Кошик, товарів: ${count}` : "Кошик, порожній"}
        >
          <BagIcon />
          <AnimatePresence initial={false}>
            {count > 0 && (
              <Badge
                key={count}
                aria-hidden="true"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ type: "spring", bounce: 0.35, visualDuration: 0.25 }}
              >
                {count}
              </Badge>
            )}
          </AnimatePresence>
        </IconButton>
      </Bar>

      <MenuSheet
        ref={menuRef}
        currentPath={pathname}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}
