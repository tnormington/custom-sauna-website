import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    // Custom breakpoints for responsive design
    screens: {
      xs: '475px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      // Earth tones and wood-inspired color palette
      colors: {
        // Primary brand colors - warm cedar wood tones
        cedar: {
          50: '#fdf8f3',
          100: '#f9ede0',
          200: '#f2d8bc',
          300: '#e9bd8e',
          400: '#de9a5c',
          500: '#d47f3a', // Primary cedar
          600: '#c66a2c',
          700: '#a45226',
          800: '#854325',
          900: '#6b3821',
          950: '#3a1b0f',
        },
        // Secondary colors - rich walnut tones
        walnut: {
          50: '#f9f6f3',
          100: '#f1ebe4',
          200: '#e2d5c6',
          300: '#cfb9a2',
          400: '#b9977a',
          500: '#a97f60', // Primary walnut
          600: '#9c6d51',
          700: '#825844',
          800: '#6a493c',
          900: '#573d33',
          950: '#2f1f1a',
        },
        // Accent colors - warm ember/fire tones
        ember: {
          50: '#fef5ee',
          100: '#fde8d7',
          200: '#facfae',
          300: '#f6ae7a',
          400: '#f18444',
          500: '#ed6420', // Primary ember
          600: '#de4c16',
          700: '#b83914',
          800: '#932f18',
          900: '#772917',
          950: '#40120a',
        },
        // Natural stone/slate tones for neutrals
        stone: {
          50: '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716c', // Primary stone
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          900: '#1c1917',
          950: '#0c0a09',
        },
        // Forest/nature green accents
        forest: {
          50: '#f3faf3',
          100: '#e3f5e3',
          200: '#c8eac9',
          300: '#9dd89f',
          400: '#6bc06e',
          500: '#46a549', // Primary forest
          600: '#35873a',
          700: '#2d6b30',
          800: '#28562a',
          900: '#234725',
          950: '#0f2711',
        },
        // Warm cream/ivory backgrounds
        cream: {
          50: '#fefdfb',
          100: '#fdf9f3',
          200: '#faf2e5',
          300: '#f5e6d0',
          400: '#eed5b3',
          500: '#e5c293', // Primary cream
          600: '#d9a96d',
          700: '#c98e4f',
          800: '#a67342',
          900: '#875f38',
          950: '#482f1c',
        },
        // Semantic colors mapped to brand palette
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          foreground: 'var(--secondary-foreground)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)',
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--card-foreground)',
        },
        border: 'var(--border)',
        ring: 'var(--ring)',
      },
      // Typography scale with natural, readable fonts
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Display sizes for hero sections
        'display-2xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-xl': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-md': ['2.25rem', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        'display-sm': ['1.875rem', { lineHeight: '1.3' }],
        // Body text sizes
        'body-xl': ['1.25rem', { lineHeight: '1.75' }],
        'body-lg': ['1.125rem', { lineHeight: '1.75' }],
        'body-md': ['1rem', { lineHeight: '1.75' }],
        'body-sm': ['0.875rem', { lineHeight: '1.65' }],
        'body-xs': ['0.75rem', { lineHeight: '1.5' }],
      },
      // Extended spacing system
      spacing: {
        '4.5': '1.125rem',
        '13': '3.25rem',
        '15': '3.75rem',
        '17': '4.25rem',
        '18': '4.5rem',
        '19': '4.75rem',
        '21': '5.25rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
        '42': '10.5rem',
        '50': '12.5rem',
        '54': '13.5rem',
        '58': '14.5rem',
        '62': '15.5rem',
        '66': '16.5rem',
        '70': '17.5rem',
        '74': '18.5rem',
        '78': '19.5rem',
        '82': '20.5rem',
        '86': '21.5rem',
        '90': '22.5rem',
        '94': '23.5rem',
        '98': '24.5rem',
        '100': '25rem',
      },
      // Border radius for rounded, natural feel
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      // Box shadows with warm undertones
      boxShadow: {
        'warm-sm': '0 1px 2px 0 rgba(180, 120, 60, 0.05)',
        warm: '0 1px 3px 0 rgba(180, 120, 60, 0.1), 0 1px 2px -1px rgba(180, 120, 60, 0.1)',
        'warm-md':
          '0 4px 6px -1px rgba(180, 120, 60, 0.1), 0 2px 4px -2px rgba(180, 120, 60, 0.1)',
        'warm-lg':
          '0 10px 15px -3px rgba(180, 120, 60, 0.1), 0 4px 6px -4px rgba(180, 120, 60, 0.1)',
        'warm-xl':
          '0 20px 25px -5px rgba(180, 120, 60, 0.1), 0 8px 10px -6px rgba(180, 120, 60, 0.1)',
        'warm-2xl': '0 25px 50px -12px rgba(180, 120, 60, 0.25)',
        'warm-inner': 'inset 0 2px 4px 0 rgba(180, 120, 60, 0.05)',
        glow: '0 0 20px rgba(212, 127, 58, 0.3)',
        'glow-lg': '0 0 40px rgba(212, 127, 58, 0.4)',
      },
      // Background gradients
      backgroundImage: {
        'gradient-warm': 'linear-gradient(135deg, var(--cedar-500) 0%, var(--ember-500) 100%)',
        'gradient-wood':
          'linear-gradient(180deg, var(--walnut-100) 0%, var(--cream-100) 50%, var(--walnut-50) 100%)',
        'gradient-natural':
          'linear-gradient(135deg, var(--forest-50) 0%, var(--cream-50) 50%, var(--cedar-50) 100%)',
        'gradient-hero':
          'linear-gradient(180deg, rgba(253, 248, 243, 0.9) 0%, rgba(250, 242, 229, 0.95) 100%)',
      },
      // Transition timings for smooth interactions
      transitionDuration: {
        '250': '250ms',
        '350': '350ms',
        '400': '400ms',
      },
      // Animation keyframes
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-down': {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-left': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'warm-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212, 127, 58, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(212, 127, 58, 0.5)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out',
        'fade-in-up': 'fade-in-up 0.5s ease-out',
        'fade-in-down': 'fade-in-down 0.5s ease-out',
        'slide-in-left': 'slide-in-left 0.5s ease-out',
        'slide-in-right': 'slide-in-right 0.5s ease-out',
        'scale-in': 'scale-in 0.3s ease-out',
        'warm-pulse': 'warm-pulse 2s ease-in-out infinite',
      },
      // Z-index scale
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [],
};
export default config;
