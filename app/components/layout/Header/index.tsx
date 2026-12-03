"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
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
  const { scrollY } = useScroll();
  const t = useTranslations();
  const pathname = usePathname();
  const router = useRouter();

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

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      // Let the browser handle new-tab clicks.
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();

      setMenuOpen(false);
      document.body.style.overflow = "";

      // Mobile menu needs time to slide away; desktop reacts immediately.
      const menuDelay = window.innerWidth <= 1024 ? 300 : 0;
      const [path, hash] = href.split("#");
      const element =
        hash && (path || "/") === pathname
          ? document.getElementById(hash)
          : null;

      setTimeout(() => {
        if (element) {
          const headerHeight = 80;
          const top = element.offsetTop - headerHeight;
          window.scrollTo({ top, behavior: "smooth" });
        } else {
          router.push(href);
        }
      }, menuDelay);
    },
    [pathname, router]
  );

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen]);

  return (
    <>
      <HeaderWrapper
        $scrolled={scrolled}
        $menuOpen={menuOpen}
        initial={false}
        animate={{ y: tucked && !menuOpen ? "-100%" : 0 }}
        transition={{ type: "spring", bounce: 0, visualDuration: 0.3 }}
      >
        <HeaderContainer>
          <HeaderLogo scrolled />

          <Navigation
            links={navLinks}
            scrolled
            onNavClick={handleNavClick}
          />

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
        onNavClick={handleNavClick}
        cta={{ href: TELEGRAM_CHAT_URL, label: t.nav.cta }}
      />
    </>
  );
}
