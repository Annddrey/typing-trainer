import { configureStore } from '@reduxjs/toolkit';
import programReducer from '@/features/programs/program-slice';
import progressReducer, {
  GUEST_STORAGE_KEY,
} from '@/features/progress/progress-slice';
import userReducer from '@/features/user/user-slice';
import { progressApi } from '@/features/progress/progress-api';

export const store = configureStore({
  reducer: {
    user: userReducer,
    programs: programReducer,
    progress: progressReducer,
    [progressApi.reducerPath]: progressApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(progressApi.middleware),
});

let previousLocalItems = store.getState().progress.localItems;

store.subscribe(() => {
  const state = store.getState();
  const currentLocalItems = state.progress.localItems;

  if (currentLocalItems === previousLocalItems) return;

  if (!state.user.user) {
    const localItems = state.progress.localItems;
    localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(localItems));
    previousLocalItems = currentLocalItems;
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
