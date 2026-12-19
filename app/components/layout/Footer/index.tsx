"use client";

import Link from "next/link";
import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { ButtonA } from "@/app/components/ui/Atelier";
import {
  INSTAGRAM_PROFILE_URL,
  MAIN_NAV,
  PHONES,
  TELEGRAM_CHAT_URL,
} from "@/app/lib/socialLinks";
import { InstagramIcon, TelegramIcon } from "@/app/images/icons";

/* A short chocolate band, as on the reference site: name, phone, icons, one
   action, then the menu in a quiet row. */

const Wrap = styled.footer`
  padding: ${theme.spacing["2xl"]} ${theme.spacing.lg};
  color: ${theme.colors.brand.cream};
  background-color: ${theme.colors.brand.chocolate};
  text-align: center;

  a {
    color: inherit;
  }

  a:hover {
    color: ${theme.colors.brand.powder};
  }
`;

const Inner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing.md};
  max-width: 900px;
  margin: 0 auto;
`;

const Mark = styled(Link)`
  font-family: ${theme.typography.fontFamily.accent};
  font-size: 1.75rem;
`;

const Phone = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: ${theme.touch.min};
  font-size: 1.25rem;
`;

const Icons = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};

  a {
    display: grid;
    place-items: center;
    width: ${theme.touch.min};
    height: ${theme.touch.min};
  }

  svg {
    width: 22px;
    height: 22px;
  }
`;

const Nav = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0 ${theme.spacing.lg};
  margin-top: ${theme.spacing.md};
  padding-top: ${theme.spacing.md};
  border-top: 1px solid rgba(250, 246, 241, 0.2);

  a {
    display: inline-flex;
    align-items: center;
    min-height: ${theme.touch.min};
  }
`;

const Small = styled.p`
  margin: 0;
  color: ${theme.colors.brand.powder};
`;

export default function Footer() {
  return (
    <Wrap>
      <Inner>
        <Mark href="/">Vikky Doch</Mark>
        {PHONES.slice(0, 1).map((p) => (
          <Phone key={p.tel} href={p.tel}>
            {p.label}
          </Phone>
        ))}
        <Icons>
          <a href={INSTAGRAM_PROFILE_URL} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
            <InstagramIcon />
          </a>
          <a href={TELEGRAM_CHAT_URL} aria-label="Telegram" target="_blank" rel="noopener noreferrer">
            <TelegramIcon />
          </a>
        </Icons>
        <ButtonA href={TELEGRAM_CHAT_URL} target="_blank" rel="noopener noreferrer" $tone="outline-light">
          Записатися на примірку
        </ButtonA>
        <nav aria-label="Меню в підвалі">
          <Nav>
            {MAIN_NAV.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </Nav>
        </nav>
        <Small>© {new Date().getFullYear()} Vikky Doch, Кропивницький</Small>
      </Inner>
    </Wrap>
  );
}
