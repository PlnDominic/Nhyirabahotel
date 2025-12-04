import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        inter: ['Inter', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
        openSans: ['"Open Sans"', 'sans-serif'],
      },
      colors: {
        // Luxury Hotel Design System - Nhyiraba Hotel
        luxury: {
          primary: '#1a1a1a',
          secondary: '#ffffff',
          accent: '#f97316', // Orange accent color
          'accent-hover': '#ea580c', // Darker orange for hover
          'text-primary': '#2d2d2d',
          'text-secondary': '#666666',
          background: '#fafafa',
          overlay: 'rgba(0, 0, 0, 0.4)',
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Main color palette - White, Chocolate, Green, Red
        "chocolate-950": "#1a0f0a",
        "chocolate-900": "#2d1810",
        "chocolate-800": "#4a2c1a",
        "chocolate-700": "#6b3e26",
        "chocolate-600": "#8b4513",
        "chocolate-500": "#a0522d",
        "chocolate-400": "#cd853f",
        "chocolate-300": "#daa520",
        "chocolate-200": "#f4a460",
        "chocolate-100": "#faebd7",
        "chocolate-50": "#fdf6f0",
        // Green palette for success states
        "success-900": "#14532d",
        "success-800": "#166534",
        "success-700": "#15803d",
        "success-600": "#16a34a",
        "success-500": "#22c55e",
        "success-400": "#4ade80",
        "success-300": "#86efac",
        "success-200": "#bbf7d0",
        "success-100": "#dcfce7",
        "success-50": "#f0fdf4",
        // Red palette for error/warning states
        "error-900": "#7f1d1d",
        "error-800": "#991b1b",
        "error-700": "#b91c1c",
        "error-600": "#dc2626",
        "error-500": "#ef4444",
        "error-400": "#f87171",
        "error-300": "#fca5a5",
        "error-200": "#fecaca",
        "error-100": "#fee2e2",
        "error-50": "#fef2f2",
        // Neutral grays for balance
        "neutral-950": "#0a0a0a",
        "neutral-900": "#171717",
        "neutral-800": "#262626",
        "neutral-700": "#404040",
        "neutral-600": "#525252",
        "neutral-500": "#737373",
        "neutral-400": "#a3a3a3",
        "neutral-300": "#d4d4d4",
        "neutral-200": "#e5e5e5",
        "neutral-100": "#f5f5f5",
        "neutral-50": "#fafafa",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-down": {
          "0%": { opacity: "0", transform: "translateY(-40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-left": {
          "0%": { opacity: "0", transform: "translateX(-40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "scale-up": {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "ken-burns": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.1)" },
        },
        bounce: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "fade-in-down": {
          "0%": { opacity: "0", transform: "translateY(-30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(50px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-right": {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.6s ease-out",
        "fade-in-up": "fade-in-up 1s ease-out",
        "fade-in-down": "fade-in-down 1s ease-out",
        "slide-in-left": "slide-in-left 0.6s ease-out",
        "slide-in-right": "slide-in-right 0.6s ease-out",
        "scale-up": "scale-up 0.6s ease-out",
        "ken-burns": "ken-burns 20s ease-in-out infinite alternate",
        bounce: "bounce 2s ease-in-out infinite",
        "fade-in-down": "fade-in-down 1s ease-out",
        "slide-up": "slide-up 2s ease-out 0.8s backwards",
        "fade-in-right": "fade-in-right 2s ease-out 1s backwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
