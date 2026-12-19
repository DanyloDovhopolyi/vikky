"use client";

import { useId, useRef } from "react";
import { getImageProps } from "next/image";
import styled from "styled-components";
import { motion, useInView, useReducedMotion } from "motion/react";
import { theme } from "@/app/styles/theme";

/*
 * "Як зняти мірки": the atelier's photo of a linen dress form, made live.
 *
 * Two frames of the same photo are stacked in one SVG:
 *   - measure-form-clean.jpg: the form with the tapes removed;
 *   - measure-form.jpg: the original, with the real tapes on it.
 * The original is shown only through a mask that follows the chosen tape.
 * Drawing that mask with pathLength makes the real tape come out from behind
 * the left side and wrap across the front; the previous tape unwinds first.
 *
 * Geometry is in the pixels of the photo (528×1280). The stage is wider than
 * the photo: x 528–880 is the label column, painted in the photo's wall
 * colour so the two read as one picture.
 */

export type MeasureId = "chest" | "waist" | "hips";

type Tape = {
  /** Left end, control point, right end of the tape's centre line. */
  l: [number, number];
  c: [number, number];
  r: [number, number];
  /** Mask width: covers the tape, its slanted ends and its cast shadow. */
  w: number;
};

export type Measure = {
  id: MeasureId;
  name: string;
  how: string;
  tape: Tape;
};

export const MEASURES: Measure[] = [
  {
    id: "chest",
    name: "Обхват грудей",
    how: "Виміряйте по найбільш виступаючих точках грудей, тримаючи стрічку горизонтально.",
    tape: { l: [160, 493], c: [316, 461.5], r: [472, 484], w: 64 },
  },
  {
    id: "waist",
    name: "Обхват талії",
    how: "Виміряйте по найвужчій частині талії, не затягуючи стрічку.",
    tape: { l: [213, 680], c: [322, 682], r: [432, 680], w: 50 },
  },
  {
    id: "hips",
    name: "Обхват стегон",
    how: "Виміряйте по найширшій частині стегон, тримаючи стрічку горизонтально.",
    tape: { l: [135, 883], c: [325, 932.5], r: [515, 900], w: 66 },
  },
];

const PHOTO_W = 528;
const VB_W = 880;
const VB_H = 1280;
/** Where the pills start (viewBox x). */
const PILL_X = 548;
const WALL = "#C7B4A5";

/* Starts a little outside the left end, so the tape emerges from behind. */
const curve = ({ l, c, r }: Tape) =>
  `M${l[0] - 14},${l[1] + 2} L${l[0]},${l[1]} Q${c[0]},${c[1]} ${r[0]},${r[1]} L${r[0] + 12},${r[1]}`;

const photo = (src: string) =>
  getImageProps({ src, alt: "", width: PHOTO_W, height: VB_H }).props.src;
const CLEAN = photo("/images/sizes/measure-form-clean.jpg");
const TAPED = photo("/images/sizes/measure-form.jpg");

const Stage = styled.div`
  position: relative;
  width: 100%;
  max-width: 480px;
  aspect-ratio: ${VB_W} / ${VB_H};
  margin: 0 auto;
  overflow: hidden;
  background: linear-gradient(to bottom, #c2ae9f, ${WALL} 40%, #c3aea0);

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  svg [data-tape] {
    cursor: pointer;
  }
`;

const Pill = styled.button<{ $top: number }>`
  position: absolute;
  left: ${(PILL_X / VB_W) * 100}%;
  top: ${({ $top }) => $top}%;
  /* Align the pill's middle with the leader line, not the whole button. */
  translate: 0 -17px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  min-height: ${theme.touch.min};
  text-align: left;

  span {
    padding: 6px 10px;
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.2;
    white-space: nowrap;
    color: ${theme.colors.brand.cream};
    background-color: ${theme.colors.brand.chocolate};
    border: 1px solid ${theme.colors.brand.chocolate};
    border-radius: ${theme.borderRadius.full};
    transition:
      background-color ${theme.transitions.fast},
      color ${theme.transitions.fast};
  }

  small {
    padding-left: 10px;
    font-size: 1rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    color: ${theme.colors.brand.ink};
  }

  /* Inactive: outlined, so the chosen one reads first. */
  &[aria-pressed="false"] span {
    color: ${theme.colors.brand.chocolate};
    background-color: rgba(250, 246, 241, 0.7);
  }

  &:focus-visible {
    outline: none;
  }

  &:focus-visible span {
    outline: 2px solid ${theme.colors.brand.cream};
    outline-offset: 2px;
  }
`;

export default function MeasureForm({
  active,
  onPick,
  valueOf,
}: {
  active: MeasureId;
  onPick: (id: MeasureId) => void;
  /** Value for the chosen size, e.g. "86–90 см"; undefined hides it. */
  valueOf: (id: MeasureId) => string | undefined;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  // The first tape wraps when the form scrolls into view, not on page load.
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const uid = useId().replace(/:/g, "");
  const id = (s: string) => `${uid}-${s}`;

  const wrapIn = reduce
    ? { duration: 0 }
    : { duration: 1.1, ease: [0.45, 0, 0.2, 1] as const, delay: 0.3 };
  const unwind = reduce ? { duration: 0 } : { duration: 0.35, ease: [0.4, 0, 1, 1] as const };

  return (
    <Stage ref={ref} role="group" aria-label="Мірки на манекені">
      <span className="sr-only">
        Лляний манекен; обрана сантиметрова стрічка обгортається навколо нього.
      </span>

      <svg viewBox={`0 0 ${VB_W} ${VB_H}`} aria-hidden="true">
        <defs>
          {/* Soft right edge of the photo, blending into the label column */}
          <linearGradient id={id("fadeG")} x1="0" x2="1">
            <stop offset="0.8" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id={id("fade")} maskContentUnits="userSpaceOnUse">
            <rect width={PHOTO_W} height={VB_H} fill={`url(#${id("fadeG")})`} />
          </mask>
          {/* Soft leading end of the tape while it wraps */}
          {/* Region in photo pixels: a bbox-relative region would clip the
              stroke of a nearly straight tape (the waist) to a hairline. */}
          <filter
            id={id("soft")}
            filterUnits="userSpaceOnUse"
            x="0"
            y="0"
            width={PHOTO_W}
            height={VB_H}
          >
            <feGaussianBlur stdDeviation="3" />
          </filter>
          <mask id={id("tapes")} maskUnits="userSpaceOnUse" x="0" y="0" width={PHOTO_W} height={VB_H}>
            {MEASURES.map((m) => {
              const on = seen && m.id === active;
              return (
                <motion.path
                  key={m.id}
                  d={curve(m.tape)}
                  fill="none"
                  stroke="#fff"
                  strokeWidth={m.tape.w}
                  filter={`url(#${id("soft")})`}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
                  transition={
                    on
                      ? { pathLength: wrapIn, opacity: { duration: 0.01, delay: reduce ? 0 : 0.3 } }
                      : { pathLength: unwind, opacity: { duration: 0.01, delay: reduce ? 0 : 0.35 } }
                  }
                />
              );
            })}
          </mask>
        </defs>

        <g mask={`url(#${id("fade")})`}>
          <image href={CLEAN} width={PHOTO_W} height={VB_H} />
          <image href={TAPED} width={PHOTO_W} height={VB_H} mask={`url(#${id("tapes")})`} />
        </g>

        {MEASURES.map((m) => {
          const on = m.id === active;
          const [rx, ry] = m.tape.r;
          return (
            <motion.g
              key={m.id}
              data-tape=""
              onClick={() => onPick(m.id)}
              initial={false}
              animate={{ opacity: on ? 1 : 0.45 }}
              transition={{ duration: 0.25 }}
            >
              {/* Leader from the tape's end to its pill */}
              <path
                d={`M${rx + 4},${ry} L${PILL_X - 6},${ry}`}
                stroke="#3B2418"
                strokeWidth={on ? 2.4 : 1.6}
              />
              <circle cx={rx + 4} cy={ry} r={on ? 6 : 4.5} fill="#3B2418" />
              {/* Wide invisible stroke: tap target where the tape goes */}
              <path d={curve(m.tape)} fill="none" stroke="transparent" strokeWidth="70" />
            </motion.g>
          );
        })}
      </svg>

      {MEASURES.map((m) => {
        const value = valueOf(m.id);
        return (
          <Pill
            key={m.id}
            type="button"
            $top={(m.tape.r[1] / VB_H) * 100}
            aria-pressed={m.id === active}
            onClick={() => onPick(m.id)}
          >
            <span>{m.name}</span>
            {value && <small>{value}</small>}
          </Pill>
        );
      })}
    </Stage>
  );
}
