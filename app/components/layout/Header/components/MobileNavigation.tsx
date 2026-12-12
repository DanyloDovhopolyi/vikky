import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, stagger, type Variants } from "motion/react";
import {
  MobileNav,
  NavLink,
  NavStitch,
  Overlay,
  MobileCta,
  MobileItem,
} from "../styles";

type NavLinkType = {
  href: string;
  label: string;
};

type MobileNavigationProps = {
  links: NavLinkType[];
  isOpen: boolean;
  onClose: () => void;
  cta: { href: string; label: string };
  label: string;
};

// Parts of the page that must not be reachable while the menu covers them.
const BACKGROUND = "main, footer, [data-mobile-contact-bar]";

const panel: Variants = {
  closed: {
    x: "100%",
    transition: { type: "spring", bounce: 0, visualDuration: 0.28 },
  },
  open: {
    x: 0,
    transition: {
      type: "spring",
      bounce: 0.12,
      visualDuration: 0.4,
      delayChildren: stagger(0.05, { startDelay: 0.1 }),
    },
  },
};

const item: Variants = {
  closed: { opacity: 0, x: 24 },
  open: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", bounce: 0.2, visualDuration: 0.35 },
  },
};

export function MobileNavigation({
  links,
  isOpen,
  onClose,
  cta,
  label,
}: MobileNavigationProps) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    // Skip anything already inert (e.g. the hidden contact bar) so closing the
    // menu never makes it interactive by mistake.
    const background = Array.from(
      document.querySelectorAll<HTMLElement>(BACKGROUND)
    ).filter((el) => !el.hasAttribute("inert"));
    background.forEach((el) => el.setAttribute("inert", ""));

    // Move focus into the menu once the panel has mounted.
    const frame = requestAnimationFrame(() =>
      panelRef.current?.querySelector<HTMLElement>("a")?.focus()
    );
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
      background.forEach((el) => el.removeAttribute("inert"));
      // Hand focus back to the toggle (or wherever it was) when the menu closes.
      if (opener && document.contains(opener)) opener.focus();
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <Overlay
          key="overlay"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        />
      )}
      {isOpen && (
        <MobileNav
          key="panel"
          id="mobile-nav"
          ref={panelRef}
          aria-label={label}
          variants={panel}
          initial="closed"
          animate="open"
          exit="closed"
        >
          {links.map((link) => (
            <MobileItem key={link.href} variants={item}>
              <NavLink
                href={link.href}
                aria-current={link.href === pathname ? "page" : undefined}
                $scrolled={false}
                onClick={onClose}
              >
                {link.label}
                {link.href === pathname && <NavStitch $light aria-hidden="true" />}
              </NavLink>
            </MobileItem>
          ))}
          <MobileItem variants={item}>
            <MobileCta
              href={cta.href}
              target="_blank"
              rel="noopener noreferrer"
              $variant="secondary"
              onClick={onClose}
            >
              {cta.label}
            </MobileCta>
          </MobileItem>
        </MobileNav>
      )}
    </AnimatePresence>
  );
}
