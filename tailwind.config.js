/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#908220', // Golden/yellowish brown from original design
        'primary-light': '#FAF3C0',
        'primary-dark': '#4A4210',
        'accent-blue': '#0ea5e9', // Hotel blue from prompt
        'dark-navy': '#131c2e', // Sidebar background
        'light-navy': '#1e293b', // Sidebar accent
        'success-green': '#10b981',
        'warning-red': '#ef4444',
        'gray-text': '#444444',
        'dark-text': '#1e1e1e',
      },
      fontFamily: {
        'rozha-one': ['"Rozha One"', 'serif'],
        'lato': ['Lato', 'sans-serif'],
        'poppins': ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'card': '2px 1px 40px 2px rgba(144,130,32,0.15)',
        'card-hover': '0px 8px 20px 4px rgba(144,130,32,0.25)',
        'navbar': '0px 2px 10px rgba(0,0,0,0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'stagger-fade-in': 'fadeIn 0.8s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: 0, transform: 'translateY(50px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
  ],
}
