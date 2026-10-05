export const AppRoute = {
  MAIN: '/',
  THEORY: '/theory',
  PROGRAM: '/program',
  EXERCISE: '/exercise',
  REGISTRATION: '/registration',
  LOGIN: '/login',
  PROFILE: '/profile',
  TESTING: '/testing',
  PASSWORD: '/password',
  PRIVACY_POLICY: '/privacy-policy',
  USER_AGREEMENT: '/user-agreement',
  LEGAL_ACCEPTANCE: '/legal-acceptance',
} as const;

export const Breakpoints = {
  Mobile: '340px',
  Tablet: '768px',
  Desktop: '1440px',
  OnlyMobile: '767px',
} as const;

export const LEGAL_DOCUMENTS = {
  userAgreement: {
    version: 'v1',
    updatedAt: '20.09.2026',
  },
  personalDataConsent: {
    version: 'v1',
    updatedAt: '25.09.2026',
  },
} as const;

export const BASE_URL = 'https://flikky.ru';
