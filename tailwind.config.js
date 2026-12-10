/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],  theme: {
    extend: {
      screens: {
        'custom-lg': '1120px',
      },
      fontFamily: {
        sans: ["var(--font-poppins-family)", "Arial", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
        poppins: ["var(--font-poppins-family)", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
