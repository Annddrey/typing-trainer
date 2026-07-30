import type { RootState } from '@/app/store';

declare global {
  interface Window {
    __PRELOADED_STATE__?: RootState;
  }
}

export {};
