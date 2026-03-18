import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { progressApi } from '../progress/progress-api';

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
  async (data: { email: string; code: string }, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/users/register/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Invalid code or server error');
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
  async (credentials: { email: string; password: string }, { dispatch }) => {
    const response = await fetch('/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) throw new Error('Login error');

    dispatch(progressApi.util.resetApiState());
    dispatch(progressApi.util.invalidateTags(['Progress']));

    return (await response.json()) as User;
  }
);

export const logoutUser = createAsyncThunk(
  'user/logout',
  async (_, { dispatch }) => {
    await fetch('/api/users/logout', { method: 'POST' });
    dispatch(progressApi.util.resetApiState());
    return null;
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState: initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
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
        state.isLoading = false;
      })
      .addMatcher(
        (action) => action.type.endsWith('/pending'),
        (state) => {
          state.isLoading = true;
          state.error = null;
        }
      )
      .addMatcher(
        (action) => action.type.endsWith('/rejected'),
        (state, action: PayloadAction<string | undefined>) => {
          state.error = action.payload || 'Произошла ошибка';
          state.isLoading = false;
        }
      );
  },
});

export const { setUser } = userSlice.actions;
export default userSlice.reducer;
