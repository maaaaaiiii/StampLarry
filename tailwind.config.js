/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./.storybook/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "var(--color-primary)",
          hover:   "var(--color-primary-hover)",
          light:   "var(--color-primary-light)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          light:   "var(--color-accent-light)",
        },
        success:  "var(--color-success)",
        warning:  "var(--color-warning)",
        danger:   "var(--color-danger)",
        info:     "var(--color-info)",
        "text-main":  "var(--color-text-main)",
        "text-sub":   "var(--color-text-sub)",
        "text-muted": "var(--color-text-muted)",
        "bg-base":    "var(--color-bg-base)",
        "bg-surface": "var(--color-bg-surface)",
        border:       "var(--color-border)",
        overlay:      "var(--color-overlay)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },
      spacing: {
        1: "4px",
        2: "8px",
        3: "12px",
        4: "16px",
        6: "24px",
        8: "32px",
        "safe": "env(safe-area-inset-bottom, 0px)",
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
      },
      fontSize: {
        display: ["28px", { lineHeight: "34px", fontWeight: "700" }],
        h1:      ["22px", { lineHeight: "28px", fontWeight: "700" }],
        h2:      ["18px", { lineHeight: "24px", fontWeight: "500" }],
        body:    ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "body-strong": ["16px", { lineHeight: "24px", fontWeight: "500" }],
        caption: ["12px", { lineHeight: "16px", fontWeight: "400" }],
        btn:     ["16px", { lineHeight: "20px", fontWeight: "500" }],
      },
      keyframes: {
        "slide-in-from-bottom-4": {
          from: { transform: "translateY(1rem)", opacity: "0" },
          to:   { transform: "translateY(0)",    opacity: "1" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
      },
      animation: {
        "slide-in-from-bottom-4": "slide-in-from-bottom-4 0.2s ease-out",
        "fade-in":                "fade-in 0.15s ease-out",
      },
    },
  },
  plugins: [],
};
