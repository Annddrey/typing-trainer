export const theme = {
  colors: {
    bg: '#FAFAFA',
    surface: '#FFFFFF',

    surfaceAlt1: '#DCFCE7',
    surfaceAlt2: '#EEF5FF',

    primary: '#16A34A',
    primaryHover: '#15803D',
    primaryLight: '#DCFCE7',

    secondary: '#DBDBDB',
    secondaryHover: '#F4F4F4',
    secondaryLight: '#EBF4FF',

    textPrimary: '#171717',
    textSecondary: '#525252',
    textMuted: '#737373',
    textPrimaryDarkBg: '#FFFFFF',

    shadow: '#00000012',

    border: '#E5E7EB',
    borderStrong: '#D1D5DB',

    buttonDark: '#0F0F0F',
    buttonDarkHover: '#16A34A',

    error: '#EF4444',

    keyBase: '#F3F4F6',
    keyNext: '#2563EB',
    keyPressed: '#15803D',
    keyHover: '#1D4ED8',

    finger: [
      '#FFBCBC',
      '#B3B3FF',
      '#FFDD99',
      '#C8E6C9',
      '#B3E5FC',
      '#FFDD99',
      '#B3B3FF',
      '#FFBCBC',
    ],
    thumb: '#DBDBDB',
  },

  typography: {
    titleSizes: {
      big: '1.875rem',
      medium: '1.5625rem',
      small: '1.25rem',
      verySmall: '0.9375rem',
    },

    titleMultipliers: {
      tablet: 1.2,
      desktop: 1.6,
    },

    fontSizes: {
      xs: '0.5rem',
      xsm: '0.875rem',
      sm: '1rem',
      md: '1.5rem',
      lg: '2rem',
      xl: '2.5rem',
    },
  },

  pageSpacing: {
    basic: '20px',
    tabletMargin: '20px',
    maxWidth: '75rem',
  },

  spacing: {
    xs: '0.5rem', // ~8px
    xsm: '0.75rem', // ~12px
    sm: '1rem', // ~16px
    smd: '1.25rem', // ~20px
    md: '1.5rem', // ~24px
    lg: '2rem', // ~32px
    xl: '2.8125rem', // ~45px
  },

  oneRem: 16,

  mixsins: {
    flexCenter: `
      display: flex;
      justify-content: center;
      align-items: center;
    `,
    flexCenterV: `
      display: flex;
      align-items: center;
    `,
    flexCenterH: `
      display: flex;
      justify-content: center;
    `,
  },
};
