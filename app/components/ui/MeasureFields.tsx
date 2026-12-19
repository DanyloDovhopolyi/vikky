"use client";

import { useId } from "react";
import Link from "next/link";
import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import {
  MEASUREMENT_FIELDS,
  measurementsComplete,
  setMeasurements,
  useMeasurements,
} from "@/app/lib/buyMode";

/*
 * «Мої мірки»: four numbers in cm plus an optional wish. Saved as she types,
 * so the next product already has them. Validation only after she leaves a
 * field (no red errors while typing).
 */

const Box = styled.fieldset`
  margin: 0;
  padding: ${theme.spacing.md};
  border: 1px solid ${theme.colors.brand.powder};
  background-color: ${theme.colors.brand.cream};

  legend {
    padding: 0 ${theme.spacing.xs};
    font-weight: 600;
    color: ${theme.colors.brand.chocolate};
  }

  > p {
    margin: 0 0 ${theme.spacing.md};
    color: ${theme.colors.text.secondary};
  }
`;

const Fields = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${theme.spacing.md} ${theme.spacing.sm};

  label {
    display: grid;
    gap: ${theme.spacing.xs};
    font-size: 0.9375rem;
    color: ${theme.colors.text.secondary};
  }

  span[data-unit] {
    position: relative;
    display: block;
  }

  span[data-unit]::after {
    content: "см";
    position: absolute;
    right: ${theme.spacing.sm};
    top: 50%;
    translate: 0 -50%;
    color: ${theme.colors.text.light};
    pointer-events: none;
  }

  input {
    width: 100%;
    min-height: ${theme.touch.min};
    padding: 0 2.25rem 0 ${theme.spacing.sm};
    font: inherit;
    font-size: 1.125rem;
    color: ${theme.colors.text.primary};
    background-color: ${theme.colors.background.primary};
    border: 1px solid ${theme.colors.brand.powder};
    border-radius: 0;
  }

  input:focus-visible {
    outline: 2px solid ${theme.colors.brand.chocolate};
    outline-offset: 1px;
  }

  input:user-invalid {
    border-color: ${theme.colors.secondary.dark};
  }
`;

const Wish = styled.label`
  display: grid;
  gap: ${theme.spacing.xs};
  margin-top: ${theme.spacing.md};
  font-size: 0.9375rem;
  color: ${theme.colors.text.secondary};

  textarea {
    min-height: 4.5rem;
    padding: ${theme.spacing.sm};
    font: inherit;
    color: ${theme.colors.text.primary};
    background-color: ${theme.colors.background.primary};
    border: 1px solid ${theme.colors.brand.powder};
    border-radius: 0;
    resize: vertical;
  }

  textarea:focus-visible {
    outline: 2px solid ${theme.colors.brand.chocolate};
    outline-offset: 1px;
  }
`;

const Foot = styled.p`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: ${theme.spacing.xs} ${theme.spacing.md};
  margin: ${theme.spacing.sm} 0 0;

  a {
    display: inline-flex;
    align-items: center;
    min-height: ${theme.touch.min};
    color: ${theme.colors.brand.chocolate};
    text-decoration: underline;
    text-decoration-color: ${theme.colors.brand.rose};
    text-underline-offset: 6px;
  }

  span {
    color: ${theme.colors.text.secondary};
  }
`;

export default function MeasureFields({ leadTime }: { leadTime?: string }) {
  const m = useMeasurements();
  const id = useId();
  const done = measurementsComplete(m);

  return (
    <Box>
      <legend>Мої мірки</legend>
      <p>
        4 мірки, 2 хвилини.
        {leadTime ? ` Пошиємо по вашій фігурі за ${leadTime}.` : ""}
      </p>

      <Fields>
        {MEASUREMENT_FIELDS.map((f) => (
          <label key={f.key} htmlFor={`${id}-${f.key}`}>
            {f.label}
            <span data-unit="">
              <input
                id={`${id}-${f.key}`}
                type="number"
                inputMode="numeric"
                min={f.min}
                max={f.max}
                step={1}
                autoComplete="off"
                value={m[f.key]}
                onChange={(e) => setMeasurements({ ...m, [f.key]: e.target.value })}
              />
            </span>
          </label>
        ))}
      </Fields>

      <Wish htmlFor={`${id}-note`}>
        Побажання (необов&apos;язково)
        <textarea
          id={`${id}-note`}
          placeholder="Наприклад: довжина нижче коліна, вільніше в плечах"
          value={m.note}
          onChange={(e) => setMeasurements({ ...m, note: e.target.value })}
        />
      </Wish>

      <Foot>
        <Link href="/sizes#measure">Як зняти мірки?</Link>
        <span aria-live="polite">{done ? "Мірки збережено ✓" : ""}</span>
      </Foot>
    </Box>
  );
}
