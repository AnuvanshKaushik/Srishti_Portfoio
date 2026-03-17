/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f4f7f2',
          100: '#eaf0e7',
          200: '#d6e2d1',
          300: '#b8c8b1',
          400: '#8ea684',
          500: '#68866d',
          600: '#4f6754',
          700: '#394d3f',
          800: '#28362c',
          900: '#18221b'
        },
        linen: '#fffaf4',
        lavender: '#ebe6f5',
        calm: '#f6f4ef',
        gold: '#bfa56a'
      },
      boxShadow: {
        soft: '0 10px 25px rgba(36, 36, 36, 0.11)' 
      },
      fontFamily: {
        body: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        heading: ['Lora', 'Playfair Display', 'serif']
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
};
