import { useEffect } from "react";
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
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  cta: { href: string; label: string };
};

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
  onNavClick,
  cta,
}: MobileNavigationProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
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
                onClick={(e) => onNavClick(e, link.href)}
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
