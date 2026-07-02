/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: "#0B0F19",
        glassBorder: "rgba(255, 255, 255, 0.08)",
        glassBg: "rgba(15, 22, 42, 0.65)",
        neonCyan: "#00F2FE",
        neonPurple: "#4FACFE",
        accentMagenta: "#F35588",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "neon-grad": "linear-gradient(135deg, #00F2FE 0%, #4FACFE 100%)",
      },
    },
  },
  plugins: [],
}
