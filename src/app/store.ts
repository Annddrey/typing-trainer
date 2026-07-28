import {
  configureStore,
  Middleware,
  createListenerMiddleware,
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
import { progressApi } from '@/features/progress/progress-api';
import { testResultsApi } from '@/features/test-results/test-results-api';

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

export const store = configureStore({
  reducer: {
    user: userReducer,
    programs: programReducer,
    progress: progressReducer,
    testing: testingReducer,
    [progressApi.reducerPath]: progressApi.reducer,
    [testResultsApi.reducerPath]: testResultsApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .prepend(listenerMiddleware.middleware)
      .concat(progressApi.middleware)
      .concat(testResultsApi.middleware)
      .concat(progressMiddleware),
});

export type AppStore = typeof store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
