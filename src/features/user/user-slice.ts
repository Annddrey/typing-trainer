import {
  createAsyncThunk,
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
  PayloadAction,
} from '@reduxjs/toolkit';
import { progressApi } from '@/features/progress/progress-api';
import { testResultsApi } from '@/features/test-results/test-results-api';
import { clearLocalProgress } from '@/features/progress/progress-slice';

export const checkAuth = createAsyncThunk(
  'user/checkAuth',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/users/me');

      if (!response.ok) return null;
      const text = await response.text();

      if (!text) return null;

      const user = JSON.parse(text);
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
      const response = await fetch('/api/auth/register/verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: userData.username,
          email: userData.email,
          password: userData.passwordOne,
        }),
      });

      let data: unknown;

      if (response.status !== 204) {
        try {
          data = await response.json();
        } catch {
          data = null;
        }
      }

      if (!response.ok)
        return rejectWithValue(
          data && typeof data === 'object' && 'message' in data
            ? (data as { message?: string }).message
            : 'Error when sending the code'
        );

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
      const response = await fetch('/api/auth/register/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Invalid code or server error');

      const result: ConfirmationResponse = await response.json();

      if (result.resultType === 'REGISTERED') {
        dispatch(clearLocalProgress());
      }

      return result;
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
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        let errorMessage = 'Login failed';
        try {
          const errorData = await response.json();
          errorMessage = errorData.error || errorMessage;
        } catch {}
        return rejectWithValue(errorMessage);
      }

      dispatch(clearLocalProgress());
      dispatch(progressApi.util.invalidateTags(['Progress']));
      dispatch(
        testResultsApi.util.invalidateTags([{ type: 'TestResult', id: 'LIST' }])
      );

      return (await response.json()) as User;
    } catch (error) {
      if (error instanceof TypeError) {
        return rejectWithValue('Network error. Please check your connection.');
      }
      return rejectWithValue('An unknown error occurred');
    }
  }
);

export const logoutUser = createAsyncThunk<null, void>(
  'user/logout',
  async (_, { dispatch }) => {
    await fetch('/api/auth/logout', { method: 'POST' });

    dispatch(userSlice.actions.setUser(null));
    dispatch(progressApi.util.resetApiState());
    dispatch(testResultsApi.util.resetApiState());

    return null;
  }
);

export const updateUsername = createAsyncThunk(
  'user/updateUsername',
  async (credentials: { username: string }, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/users/me/username', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) throw new Error('Update username error');

      return (await response.json()) as User;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  }
);

export const deleteAccount = createAsyncThunk(
  'user/deleteAccount',
  async (_, { rejectWithValue, dispatch }) => {
    try {
      const response = await fetch('/api/users/me', {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('User deletion error');

      dispatch(userSlice.actions.setUser(null));
      dispatch(progressApi.util.resetApiState());
      dispatch(testResultsApi.util.resetApiState());
      return null;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  }
);

export const forgotPassword = createAsyncThunk(
  'user/forgotPassword',
  async (credentials: ForgotPasswordRequest, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/auth/password/forgot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      let data: unknown;

      if (response.status !== 204) {
        try {
          data = await response.json();
        } catch {
          data = null;
        }
      }

      if (!response.ok)
        throw new Error(
          data && typeof data === 'object' && 'message' in data
            ? (data as { message: string }).message
            : 'Update password error'
        );

      return null;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  }
);

export const resetPassword = createAsyncThunk(
  'user/resetPassword',
  async (credentials: ResetPasswordRequest, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/auth/password/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      let data: unknown;

      if (response.status !== 204) {
        try {
          data = await response.json();
        } catch {
          data = null;
        }
      }

      if (!response.ok)
        throw new Error(
          data && typeof data === 'object' && 'message' in data
            ? (data as { message: string }).message
            : 'Update password error'
        );

      return null;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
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
        state.user = action.payload.user;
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
      .addCase(updateUsername.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addMatcher(
        isPending(
          requestVerification,
          confirmRegistration,
          loginUser,
          logoutUser,
          updateUsername,
          deleteAccount,
          forgotPassword,
          resetPassword
        ),
        (state) => {
          state.isLoading = true;
          state.error = null;
        }
      )
      .addMatcher(
        isFulfilled(
          requestVerification,
          confirmRegistration,
          loginUser,
          logoutUser,
          updateUsername,
          deleteAccount,
          forgotPassword,
          resetPassword
        ),
        (state) => {
          state.isLoading = false;
        }
      )
      .addMatcher(
        isRejected(
          requestVerification,
          confirmRegistration,
          loginUser,
          logoutUser,
          updateUsername,
          deleteAccount,
          forgotPassword,
          resetPassword
        ),
        (state, action) => {
          state.error =
            (action.payload as string) ||
            action.error.message ||
            'An error has occurred';
          state.isLoading = false;
        }
      );
  },
});

export const { resetError } = userSlice.actions;
export default userSlice.reducer;
