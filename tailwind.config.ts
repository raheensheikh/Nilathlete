import type { Config } from "tailwindcss";

export default {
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
      },
      fontFamily: {
        Jost: ['var(--font-Jost)'],
        JostItalic: ['var(--font-JostItalic)'],
        Inter: ['var(--font-Inter)']
      }
    },
  },
  plugins: [],
} satisfies Config;
