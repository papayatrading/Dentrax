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
        primary: '#0066CC',      // Oral-B blue
        secondary: '#0099FF',    // Light blue accent
        accent: '#00A3FF',       // Keep for compatibility
        medical: '#00B894',      // Medical green for health elements
        trust: '#2D3748',        // Dark gray for trust elements
        clean: '#F7FAFC',        // Very light gray for clean backgrounds
        text: '#1A202C',         // Dark text
        light: '#EDF2F7',        // Light background
        white: '#FFFFFF',
      },
    },
  },
  plugins: [],
}