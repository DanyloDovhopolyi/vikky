import { useState } from "react";
import { usePathname } from "next/navigation";
import { Nav, NavLink, NavStitch } from "../styles";

type NavLink = {
  href: string;
  label: string;
};

type NavigationProps = {
  links: NavLink[];
  scrolled: boolean;
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
};

export function Navigation({ links, scrolled, onNavClick }: NavigationProps) {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);
  // The stitch rests under the current page and follows the pointer or focus.
  const marked = hovered ?? links.find((l) => l.href === pathname)?.href;

  return (
    <Nav
      $isOpen={false}
      className="desktop-nav"
      onMouseLeave={() => setHovered(null)}
    >
      {links.map((link) => (
        <NavLink
          key={link.href}
          href={link.href}
          aria-current={link.href === pathname ? "page" : undefined}
          $scrolled={scrolled}
          onClick={(e) => onNavClick(e, link.href)}
          onMouseEnter={() => setHovered(link.href)}
          onFocus={() => setHovered(link.href)}
          onBlur={() => setHovered(null)}
        >
          {link.label}
          {marked === link.href && (
            <NavStitch
              layoutId="nav-stitch"
              aria-hidden="true"
              transition={{ type: "spring", bounce: 0.2, visualDuration: 0.3 }}
            />
          )}
        </NavLink>
      ))}
    </Nav>
  );
}
