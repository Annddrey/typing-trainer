import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ProgramState {
  items: ProgramProgress[];
  isLoading: boolean;
}

const initialState: ProgramState = {
  items: [],
  isLoading: false,
};

const progressSlice = createSlice({
  name: 'progress',
  initialState: initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setProgress: (state, action: PayloadAction<ProgramProgress[]>) => {
      state.items = action.payload;
    },
    updateExerciseProgress: (
      state,
      action: PayloadAction<{
        programId: number;
        exerciseId: number;
        mistakes: number;
        speed: number;
        goals: ExerciseGoals;
      }>
    ) => {
      const { programId, exerciseId, mistakes, speed, goals } = action.payload;

      let program = state.items.find((p) => p.programId === programId);

      if (!program) {
        program = { programId, exercises: {} };
        state.items.push(program);
      }

      const prevResult = program.exercises[exerciseId];

      program.exercises[exerciseId] = {
        minMistakes: prevResult.minMistakes || mistakes <= goals.minMistakes,
        noMistakes: prevResult.noMistakes || mistakes === 0,
        targetSpeed: prevResult.targetSpeed || speed >= goals.targetSpeed,
      };
    },
  },
});

export const { setLoading, setProgress, updateExerciseProgress } =
  progressSlice.actions;
export default progressSlice.reducer;
