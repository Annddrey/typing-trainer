import { RootState } from '@/app/store';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

export const EXCLUDE_TEXT_IDS = 'exclude_test_text_ids';

export const fetchNewText = createAsyncThunk<
  TestText,
  void,
  { rejectValue: string }
>('testing/fetchNewText', async (_, { getState, rejectWithValue }) => {
  try {
    const state = getState() as RootState;
    const lang = state.programs.currentProgramLang;
    const excludeStr = Object.keys(state.testing.excludeIds).join(',');

    const excludeParameter =
      excludeStr !== '' ? `&excludeIds=${excludeStr}` : '';

    const url =
      `/api/texts/random?lang=${lang !== '' ? lang : ''}` + excludeParameter;

    const response = await fetch(url);
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));

      throw new Error(
        errorData.message || `Ошибка сервера: ${response.status}`
      );
    }

    return (await response.json()) as TestText;
  } catch (error) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }
    return rejectWithValue('An unknown error occurred');
  }
});

export const loadLocalExcludeIds = (): TextIds => {
  const saved = localStorage.getItem(EXCLUDE_TEXT_IDS);
  return saved ? JSON.parse(saved) : {};
};

interface TestingState {
  excludeIds: TextIds;
  currentText: string;
  isLoading: boolean;
  error: string | null;
}

const initialState: TestingState = {
  excludeIds: {},
  currentText: '',
  isLoading: false,
  error: null,
};

const testingSlice = createSlice({
  name: 'testing',
  initialState: initialState,

  reducers: {
    setLocalExcludeIds: (state, action: PayloadAction<TextIds>) => {
      state.excludeIds = action.payload;
    },

    cleanupOldIds: (state, action: PayloadAction<number>) => {
      const maxLifetime = action.payload;

      for (const id in state.excludeIds) {
        if (Date.now() - state.excludeIds[id] > maxLifetime)
          delete state.excludeIds[id];
      }
    },

    resetError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchNewText.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchNewText.fulfilled, (state, action) => {
        state.isLoading = false;
        state.excludeIds[action.payload.id] = Date.now();
        state.currentText = action.payload.text;
      })
      .addCase(fetchNewText.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'An error has occurred';
      });
  },
});

export const { setLocalExcludeIds, cleanupOldIds, resetError } =
  testingSlice.actions;
export default testingSlice.reducer;
