/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff5ff",
          100: "#dbe7fd",
          200: "#bfd3fc",
          300: "#93b4fa",
          400: "#608af5",
          500: "#3b63ef",
          600: "#2445e4",
          700: "#1c33d1",
          800: "#1e2cab",
          900: "#1e2a87",
          950: "#161c56",
        },
        slate: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617",
        },
        surface: "#f8fafc",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        serif: ["Playfair Display", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(0,0,0,0.06), 0 1px 2px -1px rgba(0,0,0,0.04)",
        "card-md": "0 4px 16px 0 rgba(0,0,0,0.08)",
        "card-lg": "0 12px 40px 0 rgba(0,0,0,0.10)",
        brand: "0 0 0 3px rgba(59,99,239,0.2)",
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
        "brand-gradient": "linear-gradient(135deg, #2445e4 0%, #3b63ef 100%)",
        "subtle-gradient": "linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};