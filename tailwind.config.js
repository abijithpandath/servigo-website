// tailwind.config.cjs
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  safelist: [
    // Safelist the color patterns used dynamically in your components
    // e.g., bg-emerald-600, bg-blue-100, text-orange-600, etc.
    {
      pattern: /(bg|text|border)-(emerald|blue|sky|purple|orange|green|amber|gray)-(100|200|300|400|500|600|700|800|900)/
    },
    {
      pattern: /bg-(emerald|gray)-900\/50/ // your half-opacity example
    }
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
