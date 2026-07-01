/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        // Brand — single Action Blue accent (Apple-inspired CI)
        primary: {
          DEFAULT: '#0066cc',
          focus: '#0071e3',
          'on-dark': '#2997ff',
          container: '#0071e3',
          fixed: '#0071e3',
          'fixed-dim': '#0066cc',
          tint: '#0071e3',
          inverse: '#2997ff',
        },
        'on-primary': '#ffffff',
        'on-primary-container': '#ffffff',
        'on-primary-fixed': '#ffffff',
        'on-primary-fixed-variant': '#ffffff',

        // Secondary — no second brand accent; alias to Action Blue
        secondary: {
          DEFAULT: '#7a7a7a',
          container: '#f5f5f7',
          fixed: '#0071e3',
          'fixed-dim': '#0066cc',
          gold: '#0066cc',
        },
        'on-secondary': '#ffffff',
        'on-secondary-container': '#1d1d1f',
        'on-secondary-fixed': '#ffffff',
        'on-secondary-fixed-variant': '#ffffff',

        // Tertiary — unused in templates, kept inert
        tertiary: {
          DEFAULT: '#f5f5f7',
          container: '#f5f5f7',
          fixed: '#f5f5f7',
          'fixed-dim': '#f5f5f7',
        },
        'on-tertiary': '#1d1d1f',
        'on-tertiary-container': '#1d1d1f',
        'on-tertiary-fixed': '#1d1d1f',
        'on-tertiary-fixed-variant': '#1d1d1f',

        // Semantic — recognizable status colors (out of brand-identity scope)
        error: {
          DEFAULT: '#EA4335',
          container: '#ffdad6',
        },
        'on-error': '#ffffff',
        'on-error-container': '#93000a',

        success: '#34A853',
        warning: '#F9AB00',
        neutral: '#e0e0e0',

        // Surface — Apple's white / parchment scale
        surface: {
          DEFAULT: '#ffffff',
          bright: '#ffffff',
          dim: '#f5f5f7',
          'container-lowest': '#ffffff',
          'container-low': '#f5f5f7',
          container: '#fafafc',
          'container-high': '#ececed',
          'container-highest': '#e0e0e0',
          variant: '#f5f5f7',
          tint: '#0071e3',
        },
        'on-surface': '#1d1d1f',
        'on-surface-variant': '#7a7a7a',
        'inverse-surface': '#1d1d1f',
        'inverse-on-surface': '#ffffff',

        // Background
        background: '#ffffff',
        'on-background': '#1d1d1f',

        // Outline — Apple's hairline
        outline: {
          DEFAULT: '#e0e0e0',
          variant: '#e0e0e0',
        },

        // New CI-native token names (from the Apple design spec)
        ink: '#1d1d1f',
        'ink-strong': '#000000',
        body: '#1d1d1f',
        'body-muted': '#cccccc',
        mute: '#7a7a7a',
        canvas: '#ffffff',
        'canvas-parchment': '#f5f5f7',
        'canvas-pearl': '#fafafc',
        hairline: '#e0e0e0',
        'divider-soft': '#f0f0f0',
        'tile-dark-1': '#272729',
        'tile-dark-2': '#2a2a2c',
        'tile-dark-3': '#252527',
      },
      fontSize: {
        'hero-display':  ['56px', { lineHeight: '1.07', letterSpacing: '-0.28px',  fontWeight: '600' }],
        'display-lg':    ['40px', { lineHeight: '1.10', letterSpacing: '0',        fontWeight: '600' }],
        'display-md':    ['34px', { lineHeight: '1.47', letterSpacing: '-0.374px', fontWeight: '600' }],
        'lead':          ['28px', { lineHeight: '1.14', letterSpacing: '0.196px',  fontWeight: '400' }],
        'lead-airy':     ['24px', { lineHeight: '1.5',  letterSpacing: '0',        fontWeight: '300' }],
        'tagline':       ['21px', { lineHeight: '1.19', letterSpacing: '0.231px',  fontWeight: '600' }],
        'body-strong':   ['17px', { lineHeight: '1.24', letterSpacing: '-0.374px', fontWeight: '600' }],
        'body-lg':       ['17px', { lineHeight: '1.47', letterSpacing: '-0.374px', fontWeight: '400' }],
        'body-md':       ['16px', { lineHeight: '1.47', letterSpacing: '-0.24px',  fontWeight: '400' }],
        'body-sm':       ['14px', { lineHeight: '1.43', letterSpacing: '-0.224px', fontWeight: '400' }],
        'caption':       ['14px', { lineHeight: '1.43', letterSpacing: '-0.224px', fontWeight: '400' }],
        'caption-strong':['14px', { lineHeight: '1.29', letterSpacing: '-0.224px', fontWeight: '600' }],
        'label-md':      ['14px', { lineHeight: '1.29', letterSpacing: '-0.224px', fontWeight: '600' }],
        'label-sm':      ['12px', { lineHeight: '1.0',  letterSpacing: '-0.12px',  fontWeight: '400' }],
        'button-lg':     ['18px', { lineHeight: '1.0',  letterSpacing: '0',        fontWeight: '300' }],
        'fine-print':    ['12px', { lineHeight: '1.0',  letterSpacing: '-0.12px',  fontWeight: '400' }],
      },
      spacing: {
        'xxs': '4px',
        'xs':  '8px',
        'sm':  '12px',
        'md':  '17px',
        'lg':  '24px',
        'xl':  '32px',
        '2xl': '48px',
        '3xl': '80px',
      },
      maxWidth: {
        container: '1280px',
      },
      borderRadius: {
        none:    '0px',
        xs:      '5px',
        sm:      '8px',
        DEFAULT: '8px',
        md:      '11px',
        lg:      '18px',
        xl:      '18px',
        pill:    '9999px',
        full:    '9999px',
      },
      boxShadow: {
        'level-0': 'none',
        'level-1': '0 0 0 1px #e0e0e0',
        'level-2': '0 0 0 1px #e0e0e0',
        'level-3': 'rgba(0, 0, 0, 0.22) 3px 5px 30px 0',
      },
    },
  },
  plugins: [],
}
