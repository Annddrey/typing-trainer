import {
  configureStore,
  createListenerMiddleware,
  Middleware,
} from '@reduxjs/toolkit';
import userReducer from '@/features/user/user-slice';
import programReducer from '@/features/programs/program-slice';
import progressReducer, {
  clearLocalProgress,
  GUEST_STORAGE_KEY,
  updateExerciseProgress,
} from '@/features/progress/progress-slice';
import testingReducer, {
  cleanupOldIds,
  EXCLUDE_TEXT_IDS,
  fetchNewText,
} from '@/features/testing/testing-slice';
import legalReducer from '@/features/legal/legal-slice';
import { persistedKeyboardSettingsReducer } from '@/features/settings/keyboard/keyboard-settings-persist';
import { progressApi } from '@/features/progress/progress-api';
import { testResultsApi } from '@/features/test-results/test-results-api';
import { legalApi } from '@/features/legal/legal-api';
import { legalAcceptanceMiddleware } from '@/features/legal/legal-middleware';

const listenerMiddleware = createListenerMiddleware();

const progressMiddleware: Middleware = (store) => (next) => (action) => {
  const result = next(action);
  const state = store.getState();

  if (clearLocalProgress.match(action)) {
    localStorage.removeItem(GUEST_STORAGE_KEY);
    return result;
  }

  if (!state.user.user && updateExerciseProgress.match(action)) {
    localStorage.setItem(
      GUEST_STORAGE_KEY,
      JSON.stringify(state.progress.localItems)
    );
  }

  return result;
};

listenerMiddleware.startListening({
  actionCreator: fetchNewText.pending,
  effect: (_, listenerApi) => {
    listenerApi.dispatch(cleanupOldIds(1000 * 60 * 6));
  },
});

listenerMiddleware.startListening({
  actionCreator: fetchNewText.fulfilled,
  effect: (action, listenerApi) => {
    const state = listenerApi.getState() as RootState;
    localStorage.setItem(
      EXCLUDE_TEXT_IDS,
      JSON.stringify(state.testing.excludeIds)
    );
  },
});

const rootReducer = {
  user: userReducer,
  programs: programReducer,
  progress: progressReducer,
  testing: testingReducer,
  legal: legalReducer,
  keyboardSettings: persistedKeyboardSettingsReducer,
  [progressApi.reducerPath]: progressApi.reducer,
  [testResultsApi.reducerPath]: testResultsApi.reducer,
  [legalApi.reducerPath]: legalApi.reducer,
};

type CreateAppStoreOptions = {
  apiBaseUrl: string;
  preloadedState?: RootState;
};

export function createAppStore(
  options: CreateAppStoreOptions = { apiBaseUrl: '' }
) {
  return configureStore({
    reducer: rootReducer,

    preloadedState: options.preloadedState,

    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        thunk: {
          extraArgument: {
            apiBaseUrl: options.apiBaseUrl,
          },
        },

        serializableCheck: {
          ignoredActions: [
            'persist/PERSIST',
            'persist/REHYDRATE',
            'persist/PAUSE',
            'persist/PURGE',
            'persist/REGISTER',
            'persist/FLUSH',
          ],
        },
      })
        .prepend(listenerMiddleware.middleware)
        .concat(progressApi.middleware)
        .concat(testResultsApi.middleware)
        .concat(legalApi.middleware)
        .concat(legalAcceptanceMiddleware)
        .concat(progressMiddleware),
  });
}

export type RootState = {
  [K in keyof typeof rootReducer]: ReturnType<(typeof rootReducer)[K]>;
};
export type AppStore = ReturnType<typeof createAppStore>;
export type AppDispatch = AppStore['dispatch'];
