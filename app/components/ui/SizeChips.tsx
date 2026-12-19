"use client";

import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { sizeLabel } from "@/app/data/products";

const Chips = styled.div<{ $count: number; $wrap?: boolean }>`
  display: ${({ $wrap }) => ($wrap ? "flex" : "grid")};
  flex-wrap: wrap;
  grid-template-columns: repeat(${({ $count }) => $count}, minmax(48px, 64px));
  gap: 6px;

  label {
    position: relative;
    min-width: 48px;
    min-height: ${theme.touch.min};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 ${theme.spacing.xs};
    cursor: pointer;
    color: ${theme.colors.brand.chocolate};
    border: 1px solid ${theme.colors.brand.powder};
    border-radius: ${theme.borderRadius.sm};
    transition:
      background-color ${theme.transitions.fast},
      color ${theme.transitions.fast},
      border-color ${theme.transitions.fast};
  }

  /* Not in stock: still selectable (we sew it), marked with a dashed edge. */
  label[data-order] {
    border-style: dashed;
    border-color: ${theme.colors.text.light};
  }

  /* Long labels such as "XXXL (56)" need room at the sides. */
  ${({ $wrap }) => ($wrap ? "label { padding: 0 12px; }" : "")}

  input {
    position: absolute;
    inset: 0;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  label:has(input:checked) {
    color: ${theme.colors.brand.cream};
    background-color: ${theme.colors.brand.chocolate};
    border: 1px solid ${theme.colors.brand.chocolate};
  }

  label:has(input:focus-visible) {
    outline: 2px solid ${theme.colors.brand.chocolate};
    outline-offset: 2px;
  }
`;

/** Size radio group: native radios, so arrow keys and forms just work. */
export default function SizeChips({
  name,
  sizes,
  value,
  onChange,
  available,
  wrap,
  label = sizeLabel,
}: {
  name: string;
  sizes: string[];
  value: string | null;
  onChange: (size: string) => void;
  available: (size: string) => boolean;
  /** Wrap onto several rows (long size lists). */
  wrap?: boolean;
  label?: (size: string) => string;
}) {
  return (
    <Chips $count={sizes.length} $wrap={wrap}>
      {sizes.map((s) => (
        <label key={s} data-order={available(s) ? undefined : ""}>
          <input
            type="radio"
            name={name}
            value={s}
            checked={value === s}
            onChange={() => onChange(s)}
          />
          {label(s)}
        </label>
      ))}
    </Chips>
  );
}
