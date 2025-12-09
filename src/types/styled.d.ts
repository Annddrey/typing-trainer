import 'styled-components';
declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      bg: string;
      surface: string;

      surfaceAlt1: string;
      surfaceAlt2: string;

      primary: string;
      primaryHover: string;
      primaryLight: string;

      secondary: string;
      secondaryHover: string;
      secondaryLight: string;

      textPrimary: string;
      textSecondary: string;
      textMuted: string;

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

    mixsins: {
      flexCenter: string;
      flexCenterH: string;
      flexCenterV: string;
    };
  }
}
