/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0a0a0a',
        'bg-secondary': '#141414',
        'bg-tertiary': '#1a1a1a',
        'border-primary': '#2a2a2a',
        'text-primary': '#ffffff',
        'text-secondary': '#d1d5db',
        'text-muted': '#9ca3af',
        'accent': '#6366f1',
        'accent-hover': '#4f46e5',
        'success': '#10b981',
        'warning': '#f59e0b',
        'error': '#ef4444',
        // Paleta de marca Trinautta Labs (Servicios, Quiénes somos, Portfolio, Disertaciones).
        // Prefijo `vcl-` para no colisionar con las claves planas de arriba.
        'vcl-petroleo': '#173D42',
        'vcl-turquesa': '#F26B2B',
        'vcl-cian': '#FFB347',
        'vcl-dorado': '#2AAE9B',
        'vcl-navy': '#0F2D31',
        // El modal de contacto usa blue/green de Tailwind: se remapean a la paleta de marca.
        blue: { 50: '#FCF4EA', 100: '#FDEEDD', 200: '#FFD6B3', 400: '#FFB347', 500: '#F26B2B', 600: '#173D42', 700: '#0F2D31', 800: '#173D42', 900: '#173D42' },
        green: { 50: '#EAF7F5', 100: '#D5F0EC', 200: '#B3E4DC', 400: '#2AAE9B', 500: '#2AAE9B', 600: '#1F7A6E', 800: '#173D42', 900: '#173D42' }
      },
      fontFamily: {
        head: ["'Space Grotesk'", "'Inter'", 'system-ui', 'sans-serif'],
        body: ["'Inter'", 'system-ui', 'sans-serif'],
        vclHead: ["'Bricolage Grotesque'", 'system-ui', 'sans-serif'],
        vclBody: ["'Nunito Sans'", 'system-ui', 'sans-serif']
      },
      borderRadius: {
        default: '14px'
      },
      boxShadow: {
        default: '0 20px 40px -24px rgba(35, 34, 29, 0.35)'
      },
      spacing: {
        '70': '17.5rem',
        '15': '3.75rem'
      },
      opacity: {
        '28': '0.28'
      },
      zIndex: {
        '1': '1'
      }
    },
  },
  plugins: [],
  safelist: [
    'bg-blue-600', 'text-blue-600', 'border-blue-600', 'hover:bg-blue-600',
    'bg-slate-900', 'text-slate-900', 'border-slate-900', 'hover:bg-slate-900',
    'bg-emerald-600', 'text-emerald-600', 'border-emerald-600', 'hover:bg-emerald-600',
    'bg-teal-600', 'text-teal-600', 'border-teal-600', 'hover:bg-teal-600',
    'bg-teal-100', 'text-teal-500', 'bg-teal-500',
    'bg-white', 'bg-slate-50', 'bg-slate-950', 'bg-slate-900',
    'text-white', 'text-slate-100', 'text-slate-400',
    'border-slate-200', 'border-slate-800',
    'bg-vcl-petroleo', 'text-vcl-petroleo', 'border-vcl-petroleo', 'hover:bg-vcl-petroleo',
    'bg-vcl-turquesa', 'text-vcl-turquesa', 'border-vcl-turquesa', 'hover:bg-vcl-turquesa',
    'bg-vcl-cian', 'text-vcl-cian', 'border-vcl-cian',
    'bg-vcl-dorado', 'text-vcl-dorado', 'border-vcl-dorado', 'hover:bg-vcl-dorado',
    'bg-vcl-navy', 'text-vcl-navy', 'border-vcl-navy'
  ]
}
