import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export const GUEST_STORAGE_KEY = 'typing_trainer_guest_progress';

export const loadLocalProgress = (): ProgramProgress[] => {
  try {
    const saved = localStorage.getItem(GUEST_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    console.error('Error loading local progress: ', e);
    return [];
  }
};

interface ProgressState {
  localItems: ProgramProgress[];
}

const initialState: ProgressState = {
  localItems: [],
};

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    setLocalProgress: (state, action: PayloadAction<ProgramProgress[]>) => {
      state.localItems = action.payload;
    },

    updateExerciseProgress: (
      state,
      action: PayloadAction<{
        programId: number;
        exerciseId: number;
        results: ExerciseProgress;
      }>
    ) => {
      const { programId, exerciseId, results } = action.payload;

      let program = state.localItems.find((p) => p.programId === programId);

      if (!program) {
        program = { programId, exercises: {} };
        state.localItems.push(program);
      }

      program.exercises[exerciseId] = results;
    },

    clearLocalProgress: (state) => {
      state.localItems = [];
    },
  },
});

export const { setLocalProgress, updateExerciseProgress, clearLocalProgress } =
  progressSlice.actions;
export default progressSlice.reducer;
