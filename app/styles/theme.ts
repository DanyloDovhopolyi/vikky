export const theme = {
  colors: {
    primary: {
      main: "#3D2B22",
      light: "#5A4134",
      dark: "#2A1D17",
      contrast: "#FFFFFF",
    },
    secondary: {
      main: "#E7DACA",
      light: "#F3ECE2",
      dark: "#D6C3AC",
      contrast: "#2A1D17",
    },
    accent: {
      main: "#B5835A",
      light: "#D3AA80",
      dark: "#8E6340",
    },
    text: {
      primary: "#2A1D17",
      secondary: "#6A5446",
      light: "#9B8574",
      inverse: "#FFFFFF",
    },
    background: {
      primary: "#F3ECE2",
      secondary: "#E7DACA",
      tertiary: "#D6C3AC",
      dark: "#3D2B22",
      paper: "#FAF6F0",
    },
    white: "#FFFFFF",
    black: "#1A1A1A",
    overlay: "rgba(61, 43, 34, 0.85)",
  },

  typography: {
    fontFamily: {
      heading: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
      body: "var(--font-inter), 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      accent: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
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
    sm: "0.25rem",
    md: "0.5rem",
    lg: "1rem",
    xl: "1.5rem",
    full: "9999px",
  },

  shadows: {
    sm: "0 1px 2px rgba(44, 24, 16, 0.05)",
    md: "0 4px 6px rgba(44, 24, 16, 0.07)",
    lg: "0 10px 15px rgba(44, 24, 16, 0.1)",
    xl: "0 20px 25px rgba(44, 24, 16, 0.12)",
    inner: "inset 0 2px 4px rgba(44, 24, 16, 0.06)",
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
