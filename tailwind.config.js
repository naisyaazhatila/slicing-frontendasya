import formsPlugin from '@tailwindcss/forms';
import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,css}",
  ],
  darkMode: 'class', // Menggunakan 'class' untuk dark mode
  theme: {
    extend: {
      // Skema warna berdasarkan desain sarasa.id
      colors: {
        primary: {
          DEFAULT: '#2E5902', // Hijau tua dari footer
          light: '#4A7A1C',
          dark: '#1D3A01'
        },
        secondary: {
          DEFAULT: '#F7C04A', // Kuning/Emas dari tombol dan aksen
          light: '#FADEA4',
          dark: '#E0A62D'
        },
        accent: {
          DEFAULT: '#D9777F',
          dark: '#B36067'
        },
        'base-100': '#FEFBF6', // Warna latar belakang utama (krem/beige)
        'base-200': '#F8F4EC',
        'base-content': '#333333', // Teks utama

        // Palet Dark Mode
        'dark-primary': {
          DEFAULT: '#4A7A1C',
          light: '#6E9F3D',
          dark: '#2E5902'
        },
        'dark-secondary': {
          DEFAULT: '#F7C04A',
          light: '#FADEA4',
          dark: '#E0A62D'
        },
        'dark-base-100': '#1A202C', // Latar belakang dark mode (charcoal)
        'dark-base-200': '#2D3748',
        'dark-base-content': '#E2E8F0', // Teks utama dark mode (abu-abu muda)
      },
      // Font kustom sesuai desain
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        serif: ['Playfair Display', ...defaultTheme.fontFamily.serif],
      },
    },
  },
  plugins: [
    formsPlugin, // Plugin untuk styling form
  ],
}