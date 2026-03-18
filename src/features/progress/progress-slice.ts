import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const progressSlice = createSlice({
  name: 'progress',
  initialState: { localItems: [] as ProgramProgress[] },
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
  },
});

export const { updateExerciseProgress } = progressSlice.actions;
export default progressSlice.reducer;
