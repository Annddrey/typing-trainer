import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { progressApi } from '../progress/progress-api';
import {
  clearLocalProgress,
  GUEST_STORAGE_KEY,
} from '../progress/progress-slice';
import { testResultsApi } from '../test-results/test-results-api';

export const checkAuth = createAsyncThunk(
  'user/checkAuth',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/users/me');

      if (!response.ok) return null;

      const user = await response.json();
      return user as User;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Auth check failed'
      );
    }
  }
);

export const requestVerification = createAsyncThunk(
  'user/requestVerification',
  async (
    userData: { username: string; email: string; passwordOne: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await fetch(
        'http://localhost:8080/api/users/register/verification',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: userData.username,
            email: userData.email,
            password: userData.passwordOne,
          }),
        }
      );
      if (!response.ok) throw new Error('Error when sending the code');
      return true;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  }
);

export const confirmRegistration = createAsyncThunk(
  'user/confirmRegistration',
  async (
    data: {
      email: string;
      code: string;
      localProgress: { progress: ProgramProgress[] };
    },
    { rejectWithValue, dispatch }
  ) => {
    try {
      const response = await fetch('/api/users/register/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Invalid code or server error');
      dispatch(clearLocalProgress());
      localStorage.removeItem(GUEST_STORAGE_KEY);
      return (await response.json()) as User;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  }
);

export const loginUser = createAsyncThunk(
  'user/login',
  async (
    credentials: { email: string; password: string },
    { rejectWithValue, dispatch }
  ) => {
    try {
      const response = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) throw new Error('Login error');
      dispatch(clearLocalProgress());
      localStorage.removeItem(GUEST_STORAGE_KEY);

      dispatch(progressApi.util.invalidateTags(['Progress']));
      dispatch(
        testResultsApi.util.invalidateTags([{ type: 'TestResult', id: 'LIST' }])
      );

      return (await response.json()) as User;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  }
);

export const logoutUser = createAsyncThunk(
  'user/logout',
  async (_, { dispatch }) => {
    await fetch('/api/users/logout', { method: 'POST' });
    dispatch(userSlice.actions.setUser(null));
    dispatch(progressApi.util.resetApiState());
    dispatch(testResultsApi.util.resetApiState());
    return null;
  }
);

interface UserState {
  user: User | null;
  isLoading: boolean;
  isVerificationSent: boolean;
  error: string | null;
}

const initialState: UserState = {
  user: null,
  isLoading: false,
  isVerificationSent: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState: initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
    },
    resetError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(requestVerification.fulfilled, (state) => {
        state.isVerificationSent = true;
      })
      .addCase(confirmRegistration.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isVerificationSent = false;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isVerificationSent = false;
        state.error = null;
      })
      .addMatcher(
        (action) => action.type.endsWith('/pending'),
        (state) => {
          state.isLoading = true;
          state.error = null;
        }
      )
      .addMatcher(
        (action) => action.type.endsWith('/fulfilled'),
        (state) => {
          state.isLoading = false;
        }
      )
      .addMatcher(
        (action) => action.type.endsWith('/rejected'),
        (state, action: PayloadAction<string | undefined>) => {
          state.error = action.payload || 'An error has occurred';
          state.isLoading = false;
        }
      );
  },
});

export const { resetError } = userSlice.actions;
export default userSlice.reducer;
