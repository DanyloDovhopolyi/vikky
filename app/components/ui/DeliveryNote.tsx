"use client";

import Link from "next/link";
import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { DELIVERY_SHORT } from "@/app/data/delivery";

/*
 * Compact delivery / payment / fit terms next to a buy action, so a buyer
 * from another city sees the conditions before she decides.
 */

const Box = styled.section`
  padding: ${theme.spacing.md};
  border: 1px solid ${theme.colors.brand.powder};
  border-radius: ${theme.borderRadius.sm};

  h2 {
    margin: 0 0 ${theme.spacing.sm};
    font-size: 1rem;
    font-weight: 500;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    text-align: left;
    color: ${theme.colors.brand.chocolate};
  }

  dl div {
    display: grid;
    grid-template-columns: 7.5rem 1fr;
    gap: ${theme.spacing.sm};
    padding: ${theme.spacing.xs} 0;
  }

  dt {
    font-weight: 600;
    color: ${theme.colors.brand.chocolate};
  }

  dd {
    margin: 0;
  }

  a {
    display: inline-flex;
    align-items: center;
    min-height: ${theme.touch.min};
    color: ${theme.colors.brand.chocolate};
    text-decoration: underline;
    text-decoration-color: ${theme.colors.brand.rose};
    text-underline-offset: 6px;
  }
`;

export default function DeliveryNote() {
  return (
    <Box aria-labelledby="delivery-note">
      <h2 id="delivery-note">Доставка й оплата</h2>
      <dl>
        {DELIVERY_SHORT.map((t) => (
          <div key={t.id}>
            <dt>{t.title}</dt>
            <dd>{t.short}</dd>
          </div>
        ))}
      </dl>
      <Link href="/delivery">Усі умови</Link>
    </Box>
  );
}
