/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--ink) / <alpha-value>)",
        inkSoft: "rgb(var(--ink-soft) / <alpha-value>)",
        subtle: "rgb(var(--subtle) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        paper: "rgb(var(--paper) / <alpha-value>)",
        paperDim: "rgb(var(--paper-dim) / <alpha-value>)",
        paperSoft: "rgb(var(--paper-soft) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        surfaceDark: "rgb(var(--surface-dark) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        lineDark: "rgb(var(--line-dark) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        accentSoft: "rgb(var(--accent-soft) / <alpha-value>)",
        onAccent: "rgb(var(--on-accent) / <alpha-value>)",
        amethyst300: "rgb(var(--amethyst-300) / <alpha-value>)",
        amethyst400: "rgb(var(--amethyst-400) / <alpha-value>)",
        amethyst500: "rgb(var(--amethyst-500) / <alpha-value>)",
        amethyst600: "rgb(var(--amethyst-600) / <alpha-value>)",
        amethyst700: "rgb(var(--amethyst-700) / <alpha-value>)",
        amethyst800: "rgb(var(--amethyst-800) / <alpha-value>)",
      },
      fontFamily: {
        sans: [
          "Familjen Grotesk",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        display: [
          "Syne",
          "Familjen Grotesk",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
