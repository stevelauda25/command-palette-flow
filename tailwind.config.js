/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        page: "#E8E8E8",
        surface: "#FFFFFF",
        ink: "#101010",
        muted: "#8E8E93",
        divider: "rgba(0,0,0,0.20)",
        hover: "#F3F3F3",
      },
      boxShadow: {
        modal:
          "0 0 0 0.5px rgba(0,0,0,0.06), 0 4px 16px -4px rgba(0,0,0,0.12), 0 16px 40px -12px rgba(0,0,0,0.14)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
