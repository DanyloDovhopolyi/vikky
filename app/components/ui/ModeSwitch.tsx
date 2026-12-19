"use client";

import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { BUY_MODES, setBuyMode, useBuyMode } from "@/app/lib/buyMode";

/*
 * «Усі речі · В наявності · Пошиття по фігурі»: a filter, so clarity over
 * charm. Native radios in a fieldset: arrow keys work, one tab stop.
 */

const Group = styled.fieldset`
  margin: ${theme.spacing.lg} 0 0;
  padding: 0;
  border: 0;

  legend {
    margin-bottom: ${theme.spacing.xs};
    padding: 0;
    font-size: 0.9375rem;
    color: ${theme.colors.text.secondary};
  }

  div {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border: 1px solid ${theme.colors.brand.chocolate};
  }

  label {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: ${theme.touch.min};
    padding: ${theme.spacing.xs};
    font-size: 0.9375rem;
    line-height: 1.2;
    text-align: center;
    color: ${theme.colors.brand.chocolate};
    cursor: pointer;
    transition:
      background-color ${theme.transitions.fast},
      color ${theme.transitions.fast};
  }

  label + label {
    border-left: 1px solid ${theme.colors.brand.chocolate};
  }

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
  }

  label:has(input:focus-visible) {
    outline: 2px solid ${theme.colors.brand.chocolate};
    outline-offset: 2px;
    z-index: 1;
  }
`;

export default function ModeSwitch() {
  const mode = useBuyMode();
  return (
    <Group>
      <legend>Показати</legend>
      <div>
        {BUY_MODES.map((m) => (
          <label key={m.value}>
            <input
              type="radio"
              name="buy-mode"
              value={m.value}
              checked={mode === m.value}
              onChange={() => setBuyMode(m.value)}
            />
            {m.label}
          </label>
        ))}
      </div>
    </Group>
  );
}
