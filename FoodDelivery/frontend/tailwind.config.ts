import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF5722', // Deep Orange for branding accents
        secondary: '#FFC107', // Amber for secondary actions/highlights
        accent: '#4CAF50',    // Green for success/call to action
        background: '#F5F5F5', // Light grey for general backgrounds
        card: '#FFFFFF',     // White for cards and elevated surfaces
        textPrimary: '#212121', // Dark grey for primary text
        textSecondary: '#757575', // Medium grey for secondary text
        border: '#E0E0E0',    // Light grey for borders
      },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
        display: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;

