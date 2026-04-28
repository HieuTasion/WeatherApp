/** @type {import('tailwindcss').Config} */
module.exports = {
  // Mày phải chỉ định đúng đuôi .tsx để nó quét được class
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
};

