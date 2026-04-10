import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { getAllExercises, getNextExerciseId } from './utils';

export const fetchPrograms = createAsyncThunk<
  TypingProgram[],
  void,
  { rejectValue: string }
>('programs/fetchPrograms', async (_, { rejectWithValue }) => {
  try {
    const response = await fetch('http://localhost:8080/api/programs', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) throw new Error('Server Error');

    const data: TypingProgram[] = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }
    return rejectWithValue('An unknown error occurred');
  }
});

interface ProgramState {
  items: TypingProgram[];
  currentProgramId: number | null;
  currentProgramLang: string;
  currentExerciseId: number | null;
  isLoading: boolean;
}

const initialState: ProgramState = {
  items: [],
  currentProgramId: null,
  currentProgramLang: '',
  currentExerciseId: null,
  isLoading: false,
};

const programSlice = createSlice({
  name: 'programs',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setPrograms: (state, action: PayloadAction<TypingProgram[]>) => {
      state.items = action.payload;

      if (state.items.length > 0 && state.currentProgramId !== null) {
        state.currentProgramId = state.items[0].id;
      }
    },
    selectProgram: (state, action: PayloadAction<number>) => {
      state.currentProgramId = action.payload;
      const program = state.items.find((p) => p.id === action.payload);
      state.currentProgramLang = program?.language || '';
      state.currentExerciseId = null;
    },
    setCurrentExerciseId: (state, action: PayloadAction<number | null>) => {
      state.currentExerciseId = action.payload;
    },
    nextExercise: (state) => {
      const currentProgram = state.items.find(
        (p) => p.id === state.currentProgramId
      );
      const allExercises = getAllExercises(currentProgram);

      state.currentExerciseId = getNextExerciseId(
        allExercises,
        state.currentExerciseId
      );
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchPrograms.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchPrograms.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;

        if (state.items.length > 0 && state.currentProgramId === null) {
          state.currentProgramId = state.items[0].id;
          state.currentProgramLang = state.items[0].language;
        }
      })
      .addCase(fetchPrograms.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const {
  setLoading,
  setPrograms,
  selectProgram,
  setCurrentExerciseId,
  nextExercise,
} = programSlice.actions;

export default programSlice.reducer;
