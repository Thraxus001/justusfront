import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./products/**/*.html", "./src/**/*.{ts,html}"],
  theme: {
    extend: {
      colors: {
        ink: "#0C2B4B",      // brand navy
        tide: "#0E8FA8",     // water teal
        sun: "#E9A82B",      // solar amber
        mist: "#EEF4F7",     // pale background
        slate2: "#4A5B6C",   // body text
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ['"Public Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
