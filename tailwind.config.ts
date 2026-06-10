import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        navy: {
          DEFAULT: '#F2F4F6', // Light gray background
          light: 'rgba(255, 255, 255, 0.65)', // White glass card bg
          lighter: 'rgba(255, 255, 255, 0.85)',
          dark: '#E2E8F0', // Slightly darker slate gray for footer
          border: 'rgba(0, 0, 0, 0.08)', // Thin black border for glassmorphism
        },
        offwhite: {
          DEFAULT: '#1A1A24', // Dark charcoal text
          muted: '#6B7280', // Muted slate gray text
          darker: '#475569',
        },
        teal: {
          DEFAULT: '#0EA5E9', // Sky Blue
          hover: '#0284C7', // Deeper Sky Blue
        },
        positive: {
          DEFAULT: '#3ECF8E',
          light: 'rgba(62, 207, 142, 0.08)',
        },
        negative: {
          DEFAULT: '#E84040',
          light: 'rgba(232, 64, 64, 0.08)',
        },
      },
    },
  },
  plugins: [],
};
export default config;
