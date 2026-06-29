/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Sarabun', 'sans-serif'],
      },
      colors: {
        // Primary — Navy Blue (standard system palette)
        primary: {
          DEFAULT: '#1F3F8F',
          container: '#0d4f9f',
          fixed: '#d7e2ff',
          'fixed-dim': '#abc7ff',
          tint: '#255dad',
          inverse: '#abc7ff',
        },
        'on-primary': '#ffffff',
        'on-primary-container': '#a7c4ff',
        'on-primary-fixed': '#001b3f',
        'on-primary-fixed-variant': '#004590',

        // Secondary — Gold (standard system palette)
        secondary: {
          DEFAULT: '#6c5e00',
          container: '#f7e063',
          fixed: '#fae365',
          'fixed-dim': '#dcc74c',
          gold: '#F4C542',
        },
        'on-secondary': '#ffffff',
        'on-secondary-container': '#716300',
        'on-secondary-fixed': '#211c00',
        'on-secondary-fixed-variant': '#514700',

        // Tertiary
        tertiary: {
          DEFAULT: '#632900',
          container: '#873a00',
          fixed: '#ffdbca',
          'fixed-dim': '#ffb68f',
        },
        'on-tertiary': '#ffffff',
        'on-tertiary-container': '#ffb289',
        'on-tertiary-fixed': '#331200',
        'on-tertiary-fixed-variant': '#773200',

        // Error — standard system palette
        error: {
          DEFAULT: '#EA4335',
          container: '#ffdad6',
        },
        'on-error': '#ffffff',
        'on-error-container': '#93000a',

        // Success — standard system palette
        success: '#34A853',

        // Warning — standard system palette
        warning: '#F9AB00',

        // Neutral — standard system palette (light surfaces / muted chart fills)
        neutral: '#D9E2F2',

        // Surface
        surface: {
          DEFAULT: '#f9f9ff',
          bright: '#f9f9ff',
          dim: '#d9d9e1',
          'container-lowest': '#ffffff',
          'container-low': '#f3f3fa',
          container: '#ededf5',
          'container-high': '#e7e8ef',
          'container-highest': '#e2e2e9',
          variant: '#e2e2e9',
          tint: '#255dad',
        },
        'on-surface': '#191c21',
        'on-surface-variant': '#424751',
        'inverse-surface': '#2e3036',
        'inverse-on-surface': '#f0f0f8',

        // Background
        background: '#f9f9ff',
        'on-background': '#191c21',

        // Outline
        outline: {
          DEFAULT: '#737783',
          variant: '#c2c6d3',
        },
      },
      fontSize: {
        'display-lg':          ['57px', { lineHeight: '64px', letterSpacing: '-0.025em', fontWeight: '700' }],
        'display-md':          ['45px', { lineHeight: '52px', letterSpacing: '-0.02em',  fontWeight: '700' }],
        'display-sm':          ['36px', { lineHeight: '44px', letterSpacing: '-0.015em', fontWeight: '700' }],
        'headline-xl':         ['40px', { lineHeight: '52px', letterSpacing: '-0.02em',  fontWeight: '700' }],
        'headline-lg':         ['32px', { lineHeight: '40px', letterSpacing: '-0.01em',  fontWeight: '700' }],
        'headline-lg-mobile':  ['28px', { lineHeight: '36px', fontWeight: '700' }],
        'headline-md':         ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'headline-sm':         ['20px', { lineHeight: '28px', fontWeight: '600' }],
        'title-lg':            ['18px', { lineHeight: '28px', fontWeight: '600' }],
        'title-md':            ['16px', { lineHeight: '24px', fontWeight: '600' }],
        'title-sm':            ['14px', { lineHeight: '20px', fontWeight: '600' }],
        'body-lg':             ['18px', { lineHeight: '28px', fontWeight: '400' }],
        'body-md':             ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'body-sm':             ['14px', { lineHeight: '20px', fontWeight: '400' }],
        'label-md':            ['14px', { lineHeight: '20px', fontWeight: '600' }],
        'label-sm':            ['12px', { lineHeight: '16px', fontWeight: '500' }],
      },
      spacing: {
        'xs':  '4px',
        'sm':  '8px',
        'md':  '16px',
        'lg':  '24px',
        'xl':  '20px',   /* card spacing (gap-xl): 20px per design */
        '2xl': '48px',
        '3xl': '64px',
      },
      maxWidth: {
        container: '1280px',
      },
      borderRadius: {
        sm:      '0.25rem',
        DEFAULT: '0.5rem',
        md:      '0.75rem',
        lg:      '1rem',
        xl:      '1.5rem',
        full:    '9999px',
      },
      boxShadow: {
        'level-0': '0 0 0 1px #E2E8F0',
        'level-1': '0 2px 4px rgba(0, 56, 120, 0.06), 0 0 0 1px #E2E8F0',
        'level-2': '0 4px 14px rgba(0, 56, 120, 0.1), 0 2px 6px rgba(0, 0, 0, 0.05), 0 0 0 1px #E2E8F0',
        'level-3': '0 8px 24px rgba(0, 56, 120, 0.12), 0 4px 10px rgba(0, 0, 0, 0.06), 0 0 0 1px #E2E8F0',
      },
    },
  },
  plugins: [],
}
