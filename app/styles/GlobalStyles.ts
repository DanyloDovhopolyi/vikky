import { createGlobalStyle } from "styled-components";
import { theme } from "./theme";

export const GlobalStyles = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  section[id] {
    scroll-margin-top: 80px;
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

  /* <main> is focused programmatically by the skip link; no ring needed. */
  main:focus {
    outline: none;
  }

  /* Surface tokens: dark sections override these (see darkSurface in sections/shared). */
  :root {
    --surface: ${theme.colors.background.primary};
    --ink: ${theme.colors.text.primary};
    --muted: ${theme.colors.text.secondary};
    --rule: ${theme.colors.secondary.dark};
    --price: ${theme.colors.primary.main};
  }

  body {
    font-family: ${theme.typography.fontFamily.body};
    font-size: ${theme.typography.fontSize.base};
    line-height: ${theme.typography.lineHeight.normal};
    color: ${theme.colors.text.primary};
    background-color: ${theme.colors.background.primary};
    overflow-x: hidden;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${theme.typography.fontFamily.heading};
    font-weight: ${theme.typography.fontWeight.semibold};
    line-height: ${theme.typography.lineHeight.tight};
    letter-spacing: -0.005em;
    color: var(--ink);
  }

  h1 {
    font-size: clamp(2.5rem, 1.6rem + 3.6vw, 4.5rem);
  }

  h2 {
    font-size: clamp(2.25rem, 1.7rem + 2.2vw, 3.5rem);
  }

  h3 {
    font-size: clamp(1.4rem, 1.2rem + 0.6vw, 1.75rem);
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

  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${theme.colors.secondary.main};
  }

  ::-webkit-scrollbar-thumb {
    background: ${theme.colors.primary.light};
    border-radius: ${theme.borderRadius.full};
    
    &:hover {
      background: ${theme.colors.primary.main};
    }
  }

  :focus-visible {
    outline: 2px solid ${theme.colors.primary.main};
    outline-offset: 2px;
  }
`;
