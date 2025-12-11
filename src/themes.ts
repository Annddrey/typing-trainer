export const theme = {
  colors: {
    bg: '#FAFAFA',
    surface: '#FFFFFF',

    surfaceAlt1: '#DCFCE7',
    surfaceAlt2: '#EBF4FF',

    primary: '#16A34A',
    primaryHover: '#15803D',
    primaryLight: '#DCFCE7',

    secondary: '#2563EB',
    secondaryHover: '#1D4ED8',
    secondaryLight: '#EBF4FF',

    textPrimary: '#171717',
    textSecondary: '#525252',
    textMuted: '#737373',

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
      '#FFB3B3',
      '#FF9999',
      '#FFDD99',
      '#C8E6C9',
      '#B3E5FC',
      '#B3B3FF',
      '#E1BEE7',
      '#FFCCBC',
    ],
    thumb: '#E0E0E0',
  },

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
