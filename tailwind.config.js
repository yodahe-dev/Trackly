// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        darkBg: "#1E1E25",
        darkCard: "#2A2A34",
        textPrimary: "#E5E5E5",
        textSecondary: "#A1A1AA",
        primary: "#dc00f0ff",
        success: "#22C55E",
        error: "#EF4444",
        warning: "#FBBF24",
        info: "#3B82F6",
        border: "#3F3F46",
      },
      borderRadius: {
        xl: "1rem",
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
    },
  },
  plugins: [],
};
