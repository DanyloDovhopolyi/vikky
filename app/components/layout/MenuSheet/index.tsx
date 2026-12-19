"use client";

import { forwardRef } from "react";
import Link from "next/link";
import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import {
  ADDRESS,
  HOURS,
  INSTAGRAM_DM_URL,
  MAIN_NAV,
  MAP_URL,
  PHONE_TEL,
  TELEGRAM_CHAT_URL,
} from "@/app/lib/socialLinks";
import ContactButtons from "../ContactButtons";

/*
 * Full-screen menu as a native modal <dialog>: the browser gives us the inert
 * page, focus containment, Esc/back-gesture close and focus return to the
 * burger. Enter/exit is a CSS transition with @starting-style; browsers
 * without it just show and hide instantly.
 */
const Sheet = styled.dialog`
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  color: ${theme.colors.text.primary};
  background-color: ${theme.colors.brand.cream};

  &:modal {
    overscroll-behavior: contain;
  }

  &::backdrop {
    overflow: hidden;
    overscroll-behavior: contain;
    background-color: ${theme.colors.overlay};
  }

  opacity: 0;
  translate: -24px 0;
  transition:
    opacity 260ms ease,
    translate 320ms cubic-bezier(0.22, 1, 0.36, 1),
    overlay 320ms allow-discrete,
    display 320ms allow-discrete;

  &[open] {
    opacity: 1;
    translate: 0 0;
  }

  @starting-style {
    &[open] {
      opacity: 0;
      translate: -24px 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    translate: 0 0;
  }
`;

const Inner = styled.div`
  min-height: 100%;
  max-width: 560px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  padding: 0 ${theme.spacing.lg}
    calc(${theme.spacing.xl} + env(safe-area-inset-bottom));
`;

const Top = styled.div`
  height: var(--header-h);
  display: flex;
  align-items: center;
  margin-left: -${theme.spacing.md};

  form {
    display: contents;
  }
`;

const Close = styled.button`
  width: ${theme.touch.min};
  height: ${theme.touch.min};
  display: grid;
  place-items: center;
  color: ${theme.colors.brand.chocolate};
`;

const Nav = styled.nav`
  flex: 1;
  padding: ${theme.spacing.xl} 0;

  ul {
    border-top: 1px solid ${theme.colors.brand.powder};
  }

  a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 64px;
    border-bottom: 1px solid ${theme.colors.brand.powder};
    font-size: 1.125rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${theme.colors.brand.chocolate};
  }

  /* Current page: a rose stitch dot, not colour alone. */
  a[aria-current="page"]::after {
    content: "";
    width: 8px;
    height: 8px;
    border-radius: ${theme.borderRadius.full};
    background-color: ${theme.colors.brand.rose};
  }
`;

const Info = styled.address`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  margin-bottom: ${theme.spacing.lg};
  font-style: normal;
  color: ${theme.colors.text.secondary};

  a {
    color: ${theme.colors.brand.chocolate};
    text-decoration: underline;
    text-decoration-color: ${theme.colors.brand.rose};
    text-underline-offset: 4px;
  }
`;

type Props = {
  currentPath: string;
  onClose: () => void;
};

const MenuSheet = forwardRef<HTMLDialogElement, Props>(function MenuSheet(
  { currentPath, onClose },
  ref,
) {
  const isCurrent = (href: string) =>
    href === "/" ? currentPath === "/" : currentPath.startsWith(href);

  const close = () => {
    if (ref && typeof ref !== "function") ref.current?.close();
  };

  return (
    <Sheet id="menu-sheet" ref={ref} aria-label="Меню" onClose={onClose}>
      <Inner>
        <Top>
          <form method="dialog">
            <Close type="submit" aria-label="Закрити меню" autoFocus>
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M5 5l14 14M19 5L5 19"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </Close>
          </form>
        </Top>

        <Nav aria-label="Головне меню">
          <ul>
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  onClick={close}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Nav>

        <Info>
          <a href={MAP_URL} target="_blank" rel="noopener noreferrer">
            {ADDRESS}
          </a>
          <span>{HOURS}</span>
        </Info>

        <ContactButtons
          instagram={INSTAGRAM_DM_URL}
          telegram={TELEGRAM_CHAT_URL}
          phone={PHONE_TEL}
        />
      </Inner>
    </Sheet>
  );
});

export default MenuSheet;
