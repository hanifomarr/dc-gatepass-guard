/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#da7e6b",
        secondary: "#eb673d",
        info: "#1898be",
        success: "#81e144",
        warning: "#eeb43d",
        error: "#e80d44",
        neutral: "#0d0c0c",
        white: "#fff",
      },
    },
  },
  plugins: [],
}