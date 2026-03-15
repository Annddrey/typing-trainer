import { RootState } from '@/components/app/store';
import { createSelector } from '@reduxjs/toolkit';
import { buildExerciseById, getAllExercises } from './utils';

const selectProgramState = (state: RootState) => state.programs;

export const selectAllPrograms = (state: RootState) => state.programs.items;

export const selectIsLoading = (state: RootState) => state.programs.isLoading;

export const selectCurrentProgram = createSelector(
  [selectProgramState],
  (state) => state.items.find((p) => p.id === state.currentProgramId) || null
);

export const selectAllExercises = createSelector(
  [selectCurrentProgram],
  (currentProgram) => getAllExercises(currentProgram)
);

export const selectExerciseByIdMap = createSelector(
  [selectAllExercises],
  (selectAllExercises) => buildExerciseById(selectAllExercises)
);

export const selectCurrentExercise = createSelector(
  [
    selectExerciseByIdMap,
    (state: RootState) => state.programs.currentExerciseId,
  ],
  (map, currentId) => (currentId !== null ? map.get(currentId) : undefined)
);
