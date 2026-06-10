const colors = require('tailwindcss/colors');

module.exports = {
  // ENABLE JIT: Required for "shadow-primary-500/30" (The Glow) to work.
  mode: 'jit',

  purge: ['./src/**/*.{html,ts}'],
  darkMode: false,
  theme: {
    extend: {
      fontFamily: {
        // This adds Inter as the primary font for 'font-sans'
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        // ============================================
        // SMART SEMANTIC PALETTE
        // ============================================

        // PRIMARY: Buttons & Links
        // Maps to 'indigo' (original brand color)
        primary: colors.indigo,

        // NEUTRAL: Backgrounds & Text
        // Maps to 'blueGray' because 'slate' is undefined in v2.
        alpha: colors.blueGray,

        // SECONDARY: Accents
        // FIX: Maps to 'sky' (v2.2 supports this name)
        secondary: colors.sky,

        success: colors.emerald,

        // ============================================
        // COMPATIBILITY (Fixes the "Undefined" Crash)
        // ============================================

        // 1. We map 'slate' to 'blueGray'. 
        // Now "bg-slate-900" will actually work (instead of being ignored).
        slate: colors.blueGray,

        // 2. We map 'sky' explicitly.
        sky: colors.sky,

        // ============================================
        // BASE COLORS (original list)
        // ============================================
        transparent: 'transparent',
        current: 'currentColor',
        black: colors.black,
        white: colors.white,
        gray: colors.gray,
        indigo: colors.indigo,
        emerald: colors.emerald,
        blue: colors.blue,
        red: colors.red,
        orange: colors.orange,
        yellow: colors.yellow,
        green: colors.green,
        teal: colors.teal,
        purple: colors.purple,
        pink: colors.pink,
        cyan: colors.cyan,
        lime: colors.lime,
      },
    },
  },
  variants: {
    extend: {
      // JIT handles these automatically, but we keep them for safety
      transform: ['hover', 'group-hover', 'focus'],
      scale: ['hover', 'group-hover', 'focus'],
      boxShadow: ['hover', 'group-hover', 'focus'],
    },
  },
  plugins: [],
};