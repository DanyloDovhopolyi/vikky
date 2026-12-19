"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styled from "styled-components";
import { theme } from "@/app/styles/theme";

/*
 * One filter as a bottom sheet: a native modal <dialog> (focus trap, Esc and
 * the back gesture for free). closedby="any" adds tap-outside to close;
 * Safari does not support it yet, so the same is done by hand there.
 */

const Sheet = styled.dialog`
  inset: auto 0 0;
  width: 100%;
  max-width: 560px;
  max-height: 85dvh;
  margin: 0 auto;
  padding: 0;
  border: 0;
  color: ${theme.colors.text.primary};
  background-color: ${theme.colors.brand.cream};
  overflow: hidden;

  &[open] {
    display: flex;
    flex-direction: column;
  }

  &::backdrop {
    background-color: ${theme.colors.overlay};
  }

  opacity: 0;
  translate: 0 24px;
  transition:
    opacity 200ms ease,
    translate 280ms cubic-bezier(0.22, 1, 0.36, 1),
    overlay 280ms allow-discrete,
    display 280ms allow-discrete;

  &[open] {
    opacity: 1;
    translate: 0 0;
  }

  @starting-style {
    &[open] {
      opacity: 0;
      translate: 0 24px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    translate: 0 0;
  }

  @media (min-width: ${theme.breakpoints.md}) {
    inset: 0;
    margin: auto;
    max-width: 480px;
    height: fit-content;
  }
`;

const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.sm} ${theme.spacing.sm} ${theme.spacing.sm} ${theme.spacing.lg};
  border-bottom: 1px solid ${theme.colors.brand.powder};

  h2 {
    margin: 0;
    font-size: 1.125rem;
    font-weight: 500;
    letter-spacing: 0.05em;
    text-align: left;
    text-transform: uppercase;
  }

  button {
    display: grid;
    place-items: center;
    width: ${theme.touch.min};
    height: ${theme.touch.min};
    color: ${theme.colors.brand.chocolate};
    background: none;
    cursor: pointer;
  }
`;

const Body = styled.div`
  flex: 1;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: ${theme.spacing.lg};
`;

const Foot = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.md} ${theme.spacing.lg}
    calc(${theme.spacing.md} + env(safe-area-inset-bottom));
  border-top: 1px solid ${theme.colors.brand.powder};

  button {
    min-height: ${theme.touch.control};
    font: inherit;
    font-weight: 500;
    cursor: pointer;
  }

  button:first-child {
    color: ${theme.colors.brand.chocolate};
    background: none;
    border: 1px solid ${theme.colors.brand.chocolate};
  }

  button:last-child {
    color: ${theme.colors.brand.cream};
    background-color: ${theme.colors.brand.chocolate};
  }
`;

export default function FilterSheet({
  open,
  title,
  onClose,
  onReset,
  resultLabel,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  onReset: () => void;
  /** «Показати 5 речей». */
  resultLabel: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  /* Tap outside to close: closedby="any" where supported (set here, not as
     a prop, so styled-components does not warn), by hand in Safari. */
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if ("closedBy" in HTMLDialogElement.prototype) {
      d.setAttribute("closedby", "any");
      return;
    }
    const onClick = (e: MouseEvent) => {
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      const inside =
        r.top <= e.clientY &&
        e.clientY <= r.bottom &&
        r.left <= e.clientX &&
        e.clientX <= r.right;
      if (!inside) d.close();
    };
    d.addEventListener("click", onClick);
    return () => d.removeEventListener("click", onClick);
  }, []);

  const titleId = `sheet-${title}`;

  return (
    <Sheet
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
    >
      <Top>
        <h2 id={titleId}>{title}</h2>
        <button type="button" aria-label="Закрити" onClick={() => ref.current?.close()}>
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M5 5l14 14M19 5L5 19"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </Top>
      <Body>{children}</Body>
      <Foot>
        <button type="button" onClick={onReset}>
          Скинути
        </button>
        <button type="button" onClick={() => ref.current?.close()}>
          {resultLabel}
        </button>
      </Foot>
    </Sheet>
  );
}
