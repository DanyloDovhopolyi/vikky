import { createGlobalStyle } from "styled-components";
import { theme } from "./theme";

export const GlobalStyles = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  section[id], [id] {
    scroll-margin-top: calc(var(--header-h) + 16px);
  }

  /* Motion components honour reduced motion through <MotionConfig
     reducedMotion="user"> in PageShell; here only smooth scrolling is
     switched off. Colour/opacity transitions are not motion, so they stay. */
  html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
  }

  button, a {
    -webkit-tap-highlight-color: transparent;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* <main> is focused programmatically by the skip link; no ring needed. */
  main:focus {
    outline: none;
  }

  /* Surface tokens: dark sections override these (see darkSurface in sections/shared). */
  :root {
    --header-h: 60px;
    --surface: ${theme.colors.background.primary};
    --ink: ${theme.colors.text.primary};
    --muted: ${theme.colors.text.secondary};
    --rule: ${theme.colors.secondary.dark};
    --price: ${theme.colors.primary.main};
  }

  body {
    font-family: ${theme.typography.fontFamily.body};
    font-size: ${theme.typography.fontSize.base};
    line-height: ${theme.typography.lineHeight.relaxed};
    color: ${theme.colors.text.primary};
    background-color: ${theme.colors.background.primary};
    overflow-x: hidden;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${theme.typography.fontFamily.heading};
    font-weight: ${theme.typography.fontWeight.medium};
  }

  /* Page and section titles: thin capitals, like an atelier label. */
  h1, h2 {
    font-weight: ${theme.typography.fontWeight.regular};
    text-transform: uppercase;
    letter-spacing: 0.03em;
    line-height: ${theme.typography.lineHeight.snug};
    color: var(--ink);
    text-wrap: balance;
  }

  h1 {
    font-size: clamp(1.625rem, 1.3rem + 1.6vw, 2.5rem);
    line-height: ${theme.typography.lineHeight.tight};
  }

  h2 {
    font-size: clamp(1.375rem, 1.2rem + 1vw, 2rem);
  }

  h3 {
    font-size: clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem);
  }

  p {
    margin-bottom: ${theme.spacing.md};
    
    &:last-child {
      margin-bottom: 0;
    }
  }

  a {
    color: inherit;
    text-decoration: none;
    transition: color ${theme.transitions.fast};
    
    &:hover {
      color: ${theme.colors.primary.main};
    }
  }

  img {
    max-width: 100%;
    height: auto;
    display: block;
  }

  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    background: none;
  }

  ul, ol {
    list-style: none;
  }

  ::selection {
    background-color: ${theme.colors.primary.main};
    color: ${theme.colors.white};
  }

  html {
    scrollbar-color: ${theme.colors.secondary.dark} ${theme.colors.background.primary};
  }

  :focus-visible {
    outline: 2px solid ${theme.colors.primary.main};
    outline-offset: 2px;
  }
`;
