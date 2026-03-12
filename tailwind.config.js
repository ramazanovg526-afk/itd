/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-manrope)", "Manrope", "system-ui", "sans-serif"],
      },
      colors: {
        bg: "#07090f",
        surface: "#0d1117",
        border: "rgba(255,255,255,0.07)",
        muted: "#3d4a5c",
        text: "#e2e8f0",
        subtext: "#64748b",
        accent: "#5b6ef5",
        "accent-light": "#818cf8",
        blue: "#3b82f6",
        green: "#22c55e",
        purple: "#a855f7",
        amber: "#f59e0b",
        red: "#ef4444",
      },
      borderRadius: {
        pill: "999px",
      },
    },
  },
  plugins: [],
};
