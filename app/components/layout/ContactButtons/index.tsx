"use client";

import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import {
  INSTAGRAM_DM_URL,
  PHONE_TEL,
  TELEGRAM_CHAT_URL,
} from "@/app/lib/socialLinks";
import { InstagramIcon, PhoneIcon, TelegramIcon } from "@/app/images/icons";

const Row = styled.div<{ $compact?: boolean }>`
  display: grid;
  grid-template-columns: ${({ $compact }) =>
    $compact ? "repeat(3, minmax(0, 1fr))" : "1fr"};
  gap: ${({ $compact }) => ($compact ? "0" : theme.spacing.sm)};

  a {
    min-height: ${({ $compact }) => ($compact ? "60px" : theme.touch.control)};
    display: flex;
    flex-direction: ${({ $compact }) => ($compact ? "column" : "row")};
    align-items: center;
    justify-content: center;
    gap: ${({ $compact }) => ($compact ? "2px" : theme.spacing.sm)};
    padding: 0 ${theme.spacing.xs};
    font-size: 1rem;
    font-weight: 500;
    color: ${theme.colors.brand.chocolate};
    border: ${({ $compact }) =>
      $compact ? "0" : `1px solid ${theme.colors.brand.chocolate}`};
    border-radius: ${theme.borderRadius.sm};
    transition: background-color ${theme.transitions.fast};
  }

  a:last-child {
    color: ${theme.colors.brand.cream};
    background-color: ${theme.colors.brand.chocolate};
    border-radius: ${({ $compact }) => ($compact ? "0" : theme.borderRadius.sm)};
  }

  a:not(:last-child):hover {
    background-color: ${theme.colors.brand.milk};
  }

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
  }
`;

/**
 * Instagram · Telegram · Зателефонувати. The call button is the filled one:
 * a phone call is the fastest way to book a fitting.
 */
export default function ContactButtons({
  compact,
  instagram = INSTAGRAM_DM_URL,
  telegram = TELEGRAM_CHAT_URL,
  phone = PHONE_TEL,
}: {
  compact?: boolean;
  instagram?: string;
  telegram?: string;
  phone?: string;
}) {
  return (
    <Row $compact={compact}>
      <a href={instagram} target="_blank" rel="noopener noreferrer">
        <InstagramIcon aria-hidden="true" />
        Instagram
      </a>
      <a href={telegram} target="_blank" rel="noopener noreferrer">
        <TelegramIcon aria-hidden="true" />
        Telegram
      </a>
      <a href={phone}>
        <PhoneIcon aria-hidden="true" />
        {compact ? "Подзвонити" : "Зателефонувати"}
      </a>
    </Row>
  );
}
