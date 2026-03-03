/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ansar: {
          navy: {
            900: '#111827',
            800: '#1F2937', // Dark Text (on light)
            700: '#374151',
          },
          purple: {
            DEFAULT: '#4C1D95', // Deep Purple (Primary)
            light: '#7C3AED', // Accent Purple
            midnight: '#1E1B2E', // Midnight Background
            dark: '#2A1F4F', // Used for gradients with midnight
          },
          lavender: {
            DEFAULT: '#F5F3FF', // Soft Lavender Background
            highlight: '#C4B5FD', // Heading Highlight
          },
          text: {
            dark: '#1F2937', // Dark Text on Light
            soft: '#D1D5DB', // Soft Text on Dark
            white: '#F9FAFB', // Main headings on dark
          },
          gold: {
            DEFAULT: '#D4AF37',
            light: '#F3E5AB',
          }
        },
        background: '#F9FAFB',
        foreground: '#1F2937',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'], // Or Outfit
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': 'linear-gradient(to right bottom, rgba(10, 17, 40, 0.9), rgba(18, 0, 94, 0.8))',
      }
    },
  },
  plugins: [],
}
