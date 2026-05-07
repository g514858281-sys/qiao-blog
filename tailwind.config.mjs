/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // 暖白系背景
        bg: {
          DEFAULT: '#FAFAF5', // 页面奶油白
          alt: '#F2EDE3',     // 区段背景（更深的奶油）
          surface: '#FFFFFF', // 卡片纯白
        },
        // 文字
        ink: {
          DEFAULT: '#1A1A1A', // 主文字
          muted: '#5C5C5C',   // 次文字
          faint: '#8C8C8C',   // 弱文字
        },
        // 品牌色 — 森林绿
        brand: {
          DEFAULT: '#2B5F4A',
          deep: '#1F4634',
          tint: '#E8F0EB',
        },
        // 强调色 — 温暖金
        gold: {
          DEFAULT: '#C8924E',
          deep: '#A87632',
          tint: '#F5EDDB',
        },
        // 边框线
        line: {
          DEFAULT: '#E5E3DC',
          soft: '#F0EDE5',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Geist', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontWeight: {
        300: '300',
        400: '400',
        500: '500',
        600: '600',
        700: '700',
        800: '800',
      },
      // 流体字号系统（clamp 自动适配）
      fontSize: {
        'fluid-xs':   ['clamp(0.75rem, 0.7rem + 0.2vw, 0.875rem)',   { lineHeight: '1.5' }],
        'fluid-sm':   ['clamp(0.875rem, 0.85rem + 0.2vw, 1rem)',     { lineHeight: '1.6' }],
        'fluid-base': ['clamp(1rem, 0.95rem + 0.25vw, 1.125rem)',    { lineHeight: '1.7' }],
        'fluid-lg':   ['clamp(1.125rem, 1.05rem + 0.4vw, 1.375rem)', { lineHeight: '1.55' }],
        'fluid-xl':   ['clamp(1.25rem, 1.1rem + 0.7vw, 1.625rem)',   { lineHeight: '1.4' }],
        'fluid-2xl':  ['clamp(1.5rem, 1.25rem + 1.25vw, 2.25rem)',   { lineHeight: '1.25' }],
        'fluid-3xl':  ['clamp(1.875rem, 1.5rem + 1.875vw, 3rem)',    { lineHeight: '1.15' }],
        'fluid-4xl':  ['clamp(2.25rem, 1.75rem + 2.5vw, 4rem)',      { lineHeight: '1.08' }],
        'fluid-5xl':  ['clamp(2.75rem, 2rem + 3.75vw, 5rem)',        { lineHeight: '1.02' }],
      },
      letterSpacing: {
        tightest: '-0.04em',
        'extra-tight': '-0.025em',
      },
      maxWidth: {
        prose: '65ch',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fadeIn 0.9s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      boxShadow: {
        'soft':   '0 4px 16px -4px rgba(31, 70, 52, 0.06), 0 2px 6px -2px rgba(31, 70, 52, 0.04)',
        'lifted': '0 12px 32px -8px rgba(31, 70, 52, 0.12), 0 4px 12px -4px rgba(31, 70, 52, 0.06)',
        'inset-line': 'inset 0 -1px 0 0 #E5E3DC',
      },
    },
  },
  plugins: [],
};
