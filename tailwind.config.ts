/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",

    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        CinzelDecorative: ["Cinzel Decorative", "regular"],
        Outfit: ["Outfit", "sans-serif"],
      },
      colors: {
        dark: {
          50: "#262626",
          100: "#3C3C3C",
          150: "#1C1C1C",
          200: "#414141",
        },
        bluegrad: {
          50: "#C6E6F0",
          100: "#344395",
        },
        admnpnl: {
          50: "#E4E4E4",
        },
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
