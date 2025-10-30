/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Poppins', 'SF Pro Display', 'sans-serif'],
      },
      colors: {
        // Dentrax Brand Colors - Modern Dental Theme
        primary: '#0EA5E9',      // Bright Sky Blue - Trust & Cleanliness
        secondary: '#06B6D4',    // Vibrant Cyan - Fresh & Modern
        accent: '#10B981',       // Emerald Green - Health & Vitality
        medical: '#14B8A6',      // Teal - Medical Professional
        trust: '#1E293B',        // Slate Dark - Professional Trust
        clean: '#F8FAFC',        // Ultra Light Gray - Clean Backgrounds
        text: '#0F172A',         // Slate 900 - Rich Text
        light: '#E0F2FE',        // Sky Blue Light - Accent Backgrounds
        white: '#FFFFFF',
        // Additional Dental Theme Colors
        mint: '#A7F3D0',         // Mint Green - Fresh
        ocean: '#0284C7',        // Deep Ocean Blue - Depth
        pearl: '#F1F5F9',        // Pearl White - Premium
      },
    },
  },
  plugins: [],
}