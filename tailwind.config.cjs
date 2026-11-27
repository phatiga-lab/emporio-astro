/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2d5f4f',
          dark: '#1a3a2e',
          light: '#4a8f7f'
        },
        'accent-warm': '#d4915d',
        'accent-gold': '#c9a961',
        'accent-light': '#e8b88c',
        'bg-cream': '#faf8f5',
        'bg-light': '#f7f3f0',
        'bg-dark': '#f0ebe5',
        'text-dark': '#2c2c2c',
        'text-muted': '#6b6b6b',
        'text-light': '#8f8f8f',
        'border-soft': '#e8dfd5'
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(45, 95, 79, 0.05)',
        'md': '0 4px 6px -1px rgba(45, 95, 79, 0.1)',
        'lg': '0 10px 15px -3px rgba(45, 95, 79, 0.1)',
        'xl': '0 20px 25px -5px rgba(45, 95, 79, 0.1)'
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif']
      },
      animation: {
        'slide-in': 'slideIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out'
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateX(-10px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' }
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        }
      }
    }
  },
  plugins: []
};
