"use client";

import { useId, useRef } from "react";
import { getImageProps } from "next/image";
import styled from "styled-components";
import { motion, useInView, useReducedMotion } from "motion/react";
import { theme } from "@/app/styles/theme";
import { formatPrice, type Product } from "@/app/data/products";
import type { Look, LookItem } from "@/app/data/looks";

/*
 * The dressed form with live callouts, in one SVG over the clean photo.
 *
 * - On first view the callout lines draw out from the garments, one by one.
 * - Picking an item (its label, its dot or the garment itself) dims the
 *   photo and lights that garment up, spreading from the dot over its shape.
 * - An item left out of the order is "taken off": its garment fades into the
 *   wall colour, so the form shows exactly what is being bought.
 *
 * All geometry is in photo pixels (see data/looks.ts).
 */

const Stage = styled.div`
  position: relative;
  margin: 0 -${theme.spacing.md};
  background-color: ${theme.colors.brand.cream};
  overflow: hidden;

  @media (min-width: ${theme.breakpoints.sm}) {
    margin: 0;
  }

  @media (min-width: ${theme.breakpoints.lg}) {
    position: sticky;
    top: calc(var(--header-h) + ${theme.spacing.lg});
  }

  svg {
    display: block;
    width: 100%;
    height: auto;
  }

  svg [data-garment] {
    cursor: pointer;
  }
`;

const Label = styled.button<{ $x: number; $y: number; $side: "left" | "right" }>`
  position: absolute;
  left: ${({ $x }) => $x}%;
  top: ${({ $y }) => $y}%;
  /* The underline is the leader line itself: name above it, price below.
     The label hangs from the outer end of the line, inward. */
  translate: ${({ $side }) => ($side === "right" ? "-100% -100%" : "0 -100%")};
  display: block;
  min-width: 48px;
  padding-bottom: 6px;
  text-align: ${({ $side }) => $side};
  color: ${theme.colors.brand.chocolate};

  b {
    display: block;
    font-size: 1rem;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    line-height: 1.2;
    white-space: nowrap;
  }

  i {
    position: absolute;
    ${({ $side }) => ($side === "right" ? "right: 0;" : "left: 0;")}
    top: calc(100% + 6px);
    font-size: 1rem;
    font-style: normal;
    white-space: nowrap;
  }

  /* Taller hit area covering name and price. */
  &::after {
    content: "";
    position: absolute;
    inset: -8px -8px -34px;
  }

  &[aria-pressed="true"] b {
    font-weight: 600;
  }

  &:focus-visible {
    outline: none;
  }

  &:focus-visible b {
    outline: 2px solid ${theme.colors.brand.chocolate};
    outline-offset: 3px;
  }
`;

const toPath = (p: [number, number][]) =>
  `M${p.map(([x, y]) => `${x},${y}`).join(" L")}`;

type Entry = { item: LookItem; product: Product };

export default function LookStage({
  look,
  entries,
  active,
  isOff,
  onPick,
}: {
  look: Look;
  entries: Entry[];
  active: string | null;
  isOff: (slug: string) => boolean;
  onPick: (slug: string) => void;
}) {
  const { width: W, height: H } = look.photo;
  /* Reduced motion only shortens transitions to 0. Initial values must not
     depend on it: the server cannot know it, so the first render would
     differ from the HTML (hydration mismatch on phones with Reduce Motion). */
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const uid = useId().replace(/:/g, "");
  const id = (s: string) => `${uid}-${s}`;
  const src = getImageProps({ src: look.photo.src, alt: "", width: W, height: H }).props.src;
  const current = entries.find((e) => e.product.slug === active);

  return (
    <Stage ref={ref}>
      <span className="sr-only">{look.photo.alt}</span>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <defs>
          <filter id={id("soft")} filterUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <feGaussianBlur stdDeviation="6" />
          </filter>
          {current && (
            <clipPath id={id("spread")}>
              <motion.circle
                key={current.product.slug}
                cx={current.item.dot[0]}
                cy={current.item.dot[1]}
                initial={{ r: 0 }}
                animate={{ r: 900 }}
                transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </clipPath>
          )}
          {/* Dim everything except the chosen garment. */}
          <mask id={id("dim")} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <rect width={W} height={H} fill="#fff" />
            {current && (
              <g clipPath={`url(#${id("spread")})`} filter={`url(#${id("soft")})`}>
                {current.item.shape.map((s, i) => (
                  <polygon key={i} points={s} fill="#000" />
                ))}
              </g>
            )}
          </mask>
        </defs>

        <image href={src} width={W} height={H} />

        {/* "Taken off": garments left out of the order fade into the wall. */}
        {entries.map(({ item, product }) => (
          <motion.g
            key={`off-${product.slug}`}
            initial={false}
            animate={{ opacity: isOff(product.slug) ? 0.72 : 0 }}
            transition={{ duration: reduce ? 0 : 0.45 }}
            filter={`url(#${id("soft")})`}
          >
            {item.shape.map((s, i) => (
              <polygon key={i} points={s} fill="#FAF6F1" />
            ))}
          </motion.g>
        ))}

        <motion.rect
          width={W}
          height={H}
          fill="#2A1B14"
          mask={`url(#${id("dim")})`}
          initial={false}
          animate={{ opacity: current ? 0.5 : 0 }}
          transition={{ duration: reduce ? 0 : 0.3 }}
        />

        {/* Rose outline traced round the chosen garment */}
        {current &&
          current.item.shape.map((sh, i) => (
            <motion.polygon
              key={`${current.product.slug}-${i}`}
              points={sh}
              fill="none"
              stroke="#B98A84"
              strokeWidth="5"
              strokeLinejoin="round"
              style={{ filter: "drop-shadow(0 0 6px rgba(250, 246, 241, 0.9))" }}
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: reduce ? 0 : 0.9, ease: [0.45, 0, 0.2, 1] }}
            />
          ))}

        {/* Garments as tap targets */}
        {entries.map(({ item, product }) => (
          <g key={`hit-${product.slug}`} data-garment="" onClick={() => onPick(product.slug)}>
            {item.shape.map((s, i) => (
              <polygon key={i} points={s} fill="transparent" />
            ))}
          </g>
        ))}

        {/* Callout lines: drawn out from the garments when the form comes into view */}
        {entries.map(({ item, product }, i) => {
          const on = product.slug === active;
          const off = isOff(product.slug);
          return (
            <g key={`leader-${product.slug}`} opacity={off ? 0.45 : 1}>
              <motion.path
                d={toPath(item.leader)}
                fill="none"
                stroke="#3B2418"
                strokeWidth={on ? 2.6 : 1.6}
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: seen || reduce ? 1 : 0 }}
                transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              />
              <circle
                cx={item.dot[0]}
                cy={item.dot[1]}
                r={on ? 9 : 7}
                fill="#FAF6F1"
                stroke="#3B2418"
                strokeWidth="2"
                onClick={() => onPick(product.slug)}
                style={{ cursor: "pointer" }}
              />
            </g>
          );
        })}
      </svg>

      {entries.map(({ item, product }, i) => (
        <motion.div
          key={`label-${product.slug}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: seen || reduce ? (isOff(product.slug) ? 0.55 : 1) : 0 }}
          transition={{ duration: reduce ? 0 : 0.35, delay: seen ? 0.5 + i * 0.15 : 0 }}
        >
          <Label
            type="button"
            $x={(item.label.x / W) * 100}
            $y={(item.label.y / H) * 100}
            $side={item.label.side}
            aria-pressed={product.slug === active}
            aria-label={`${item.short}, ${formatPrice(product.price)}`}
            onClick={() => onPick(product.slug)}
          >
            <b>{item.short}</b>
            <i>{formatPrice(product.price)}</i>
          </Label>
        </motion.div>
      ))}
    </Stage>
  );
}
