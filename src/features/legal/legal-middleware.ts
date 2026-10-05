import { isRejectedWithValue } from '@reduxjs/toolkit';
import type { Middleware } from '@reduxjs/toolkit';

import type { RootState } from '@/app/store';
import { isApiError } from '@/shared/api/api-error';
import { openLegalAcceptancePopup } from './legal-slice';

export const legalAcceptanceMiddleware: Middleware<object, RootState> =
  (store) => (next) => (action) => {
    const result = next(action);

    if (!isRejectedWithValue(action)) {
      return result;
    }

    const error = action.payload;

    if (!isApiError(error) || error.status !== 403) {
      return result;
    }

    const data = error.data;

    if (
      typeof data !== 'object' ||
      data === null ||
      !('code' in data) ||
      data.code !== 'LEGAL_ACCEPTANCE_REQUIRED'
    ) {
      return result;
    }

    const state = store.getState();

    if (state.user.user && !state.legal.isAcceptancePopupOpen) {
      store.dispatch(openLegalAcceptancePopup());
    }

    return result;
  };
