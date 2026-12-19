export const theme = {
  colors: {
    /** Brand palette. Studio look (2026-12-13): cream page = photo background, chocolate for text and buttons, rose only for tiny marks. */
    brand: {
      chocolate: "#3B2418",
      rose: "#B98A84",
      powder: "#E3CDB8",
      milk: "#F1E6DA",
      cream: "#FAF6F1",
      ink: "#2A1B14",
    },
    primary: {
      main: "#3B2418",
      light: "#5A3A2A",
      dark: "#2A1B14",
      contrast: "#FAF6F1",
    },
    secondary: {
      main: "#E3CDB8",
      light: "#F1E6DA",
      dark: "#D2B79E",
      contrast: "#2A1B14",
    },
    accent: {
      main: "#B98A84",
      light: "#D9BDB8",
      dark: "#86564F",
    },
    text: {
      primary: "#2A1B14",
      secondary: "#5E4636",
      light: "#6F5848",
      inverse: "#FAF6F1",
    },
    background: {
      primary: "#FAF6F1",
      secondary: "#F1E6DA",
      tertiary: "#E3CDB8",
      dark: "#3B2418",
      paper: "#F1E6DA",
    },
    white: "#FAF6F1",
    black: "#2A1B14",
    overlay: "rgba(42, 27, 20, 0.55)",
  },

  typography: {
    fontFamily: {
      heading: "var(--font-sans), 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif",
      body: "var(--font-sans), 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif",
      /** Wordmark only. */
      accent: "var(--font-playfair), 'Playfair Display', Georgia, serif",
    },
    fontSize: {
      xs: "0.75rem", // 12px
      sm: "0.875rem", // 14px
      base: "1rem", // 16px
      md: "1.125rem", // 18px
      lg: "1.25rem", // 20px
      xl: "1.5rem", // 24px
      "2xl": "1.875rem", // 30px
      "3xl": "2.25rem", // 36px
      "4xl": "3rem", // 48px
      "5xl": "3.75rem", // 60px
      "6xl": "4.5rem", // 72px
    },
    fontWeight: {
      light: 300,
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      tight: 1.1,
      snug: 1.25,
      normal: 1.5,
      relaxed: 1.625,
      loose: 2,
    },
    letterSpacing: {
      tight: "-0.025em",
      normal: "0",
      wide: "0.025em",
      wider: "0.05em",
      widest: "0.1em",
    },
  },

  spacing: {
    xs: "0.25rem", // 4px
    sm: "0.5rem", // 8px
    md: "1rem", // 16px
    lg: "1.5rem", // 24px
    xl: "2rem", // 32px
    "2xl": "3rem", // 48px
    "3xl": "4rem", // 64px
    "4xl": "6rem", // 96px
    "5xl": "8rem", // 128px
  },

  borderRadius: {
    none: "0",
    sm: "0",
    md: "0",
    lg: "1rem",
    xl: "1.5rem",
    full: "9999px",
  },

  /* Flat design: no shadows. Kept as tokens so old components still compile. */
  shadows: {
    sm: "none",
    md: "none",
    lg: "none",
    xl: "none",
    inner: "none",
  },

  transitions: {
    fast: "150ms ease",
    normal: "300ms ease",
    slow: "500ms ease",
    slower: "700ms ease",
    spring: "500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
  },

  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },

  container: {
    maxWidth: "1280px",
    padding: "1rem",
  },

  /** Minimum touch target and control heights (mobile-first spec). */
  touch: {
    min: "48px",
    control: "52px",
    bar: "56px",
  },

  zIndex: {
    dropdown: 100,
    sticky: 200,
    overlay: 300,
    modal: 400,
    mobileNav: 500,
    tooltip: 600,
  },
} as const;

export type Theme = typeof theme;

/** Builds an explicit transition list (never `transition: all`). */
export const transition = (
  properties: string[],
  speed: string = theme.transitions.normal
) => properties.map((p) => `${p} ${speed}`).join(", ");
