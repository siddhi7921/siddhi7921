/** @type {import('tailwindcss').Config} */
export default { content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'], theme: { extend: { colors: { medical: { 50: '#effcf9', 100: '#d8f6ef', 500: '#16a895', 600: '#0d8c7c', 700: '#0e7065' } }, boxShadow: { soft: '0 12px 40px rgba(15, 50, 64, .07)' } } }, plugins: [] };
