"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { theme } from "@/app/styles/theme";
import { useTranslations } from "@/app/i18n";
import { TELEGRAM_CHAT_URL } from "@/app/lib/socialLinks";
import {
  HeaderWrapper,
  HeaderContainer,
  HeaderActions,
  HeaderCta,
} from "./styles";
import {
  HeaderLogo,
  Navigation,
  MobileNavigation,
  HeaderSocial,
  MobileMenuToggle,
} from "./components";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tucked, setTucked] = useState(false);
  // Keyboard focus inside the header keeps it on screen (focus must stay visible).
  const [focusInside, setFocusInside] = useState(false);
  const { scrollY } = useScroll();
  const t = useTranslations();
  const navLinks = useMemo(
    () => [
      { href: "/#services", label: t.nav.services },
      { href: "/course", label: t.nav.courses },
      { href: "/prices", label: t.nav.prices },
      { href: "/#works", label: t.nav.works },
      { href: "/#about", label: t.nav.about },
      { href: "/#contacts", label: t.nav.contacts },
    ],
    [t.nav]
  );

  // Tuck the header away while reading down the page, bring it back as soon
  // as the visitor scrolls up — they are probably looking for the menu.
  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - (scrollY.getPrevious() ?? 0);
    setScrolled(y > 50);
    if (y < 120) setTucked(false);
    else if (delta > 6) setTucked(true);
    else if (delta < -6) setTucked(false);
  });

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <HeaderWrapper
        $scrolled={scrolled}
        $menuOpen={menuOpen}
        initial={false}
        animate={{ y: tucked && !menuOpen && !focusInside ? "-100%" : 0 }}
        transition={{ type: "spring", bounce: 0, visualDuration: 0.3 }}
        onFocus={(e) => setFocusInside(e.target.matches(":focus-visible"))}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null))
            setFocusInside(false);
        }}
      >
        <HeaderContainer>
          <HeaderLogo scrolled />

          <Navigation links={navLinks} scrolled />

          <HeaderActions $gap={theme.spacing.md}>
            <HeaderSocial scrolled />
            <HeaderCta
              href={TELEGRAM_CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              $size="sm"
            >
              {t.nav.cta}
            </HeaderCta>
            <MobileMenuToggle
              scrolled
              isOpen={menuOpen}
              onToggle={toggleMenu}
            />
          </HeaderActions>
        </HeaderContainer>
      </HeaderWrapper>

      <MobileNavigation
        links={navLinks}
        isOpen={menuOpen}
        onClose={closeMenu}
        label={t.nav.menuLabel}
        cta={{ href: TELEGRAM_CHAT_URL, label: t.nav.cta }}
      />
    </>
  );
}
