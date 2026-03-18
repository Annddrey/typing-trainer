import { configureStore } from '@reduxjs/toolkit';
import programReducer from '@/features/programs/program-slice';
import progressReducer from '@/features/progress/progress-slice';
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

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
