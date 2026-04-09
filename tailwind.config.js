/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'playcode-purple': '#6C35DE',
        'playcode-cyan': '#00E5FF',
        'playcode-yellow': '#FFD700',
      },
      boxShadow: {
        'cyan-glow': '0 0 10px rgba(0, 229, 255, 0.4)',
      },
    },
  },
  plugins: [],
};
