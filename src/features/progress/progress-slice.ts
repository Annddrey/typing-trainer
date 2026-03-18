import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export const GUEST_STORAGE_KEY = 'typing_trainer_guest_progress';

const loadLocalProgress = (): ProgramProgress[] => {
  try {
    const saved = localStorage.getItem(GUEST_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    console.error('Error loading local progress: ', e);
    return [];
  }
};

const progressSlice = createSlice({
  name: 'progress',
  initialState: { localItems: loadLocalProgress() },
  reducers: {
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

export const { updateExerciseProgress, clearLocalProgress } =
  progressSlice.actions;
export default progressSlice.reducer;
