import 'styled-components';
declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      bg: string;
      surface: string;

      surfaceAlt1: string;
      surfaceAlt2: string;
      surfaceAlt3: string;

      primary: string;
      primaryHover: string;
      primaryLight: string;

      secondary: string;
      secondaryHover: string;
      secondaryLight: string;

      textPrimary: string;
      textSecondary: string;
      textMuted: string;
      textLight: string;
      textPrimaryDarkBg: string;

      shadow: string;

      border: string;
      borderStrong: string;

      buttonDark: string;
      buttonDarkHover: string;

      error: string;

      keyBase: string;
      keyNext: string;
      keyPressed: string;
      keyHover: string;

      finger: string[];
      thumb: string;
    };

    typography: {
      titleSizes: {
        big: string;
        medium: string;
        small: string;
        verySmall: string;
      };

      titleMultipliers: {
        mobile: number;
        tablet: number;
      };

      fontSizes: {
        xs: string;
        xsm: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
      };
    };

    pageSpacing: {
      basic: string;
      tabletMargin: string;
      maxWidth: string;
    };

    spacing: {
      xs: string;
      xsm: string;
      sm: string;
      smd: string;
      md: string;
      lg: string;
      xl: string;
    };

    oneRem: number;
  }
}
