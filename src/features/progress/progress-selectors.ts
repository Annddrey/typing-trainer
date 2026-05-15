import { createSelector } from '@reduxjs/toolkit';
import { progressApi } from './progress-api';
import { RootState } from '@/components/app/store';
import { calculatingUnitProgress } from './utils';

const INIT_PROGRESS = {
  minMistakes: false,
  noMistakes: false,
  targetSpeed: false,
};

const EMPTY_ARRAY: ProgramProgress[] = [];

export const selectLocalProgress = (state: RootState) =>
  state.progress.localItems;

const selectServerProgress = (state: RootState) =>
  progressApi.endpoints.getUserProgress.select()(state).data ?? EMPTY_ARRAY;

export const selectAllProgressData = createSelector(
  [
    selectServerProgress,
    selectLocalProgress,
    (state: RootState) => state.user.user,
  ],
  (serverData, localDate, user) => (user ? serverData : localDate)
);

export const selectProgramProgressById = createSelector(
  [
    selectAllProgressData,
    (_state: RootState, programId: number | undefined) => programId,
  ],
  (allProgress, programId) => allProgress.find((p) => p.programId === programId)
);

export const selectProgramProgress = createSelector(
  [
    (state: RootState, programId: number | undefined) =>
      selectProgramProgressById(state, programId),
    (state: RootState, programId: number | undefined) =>
      state.programs.items.find((p) => p.id === programId),
  ],
  (programProgress, program) => {
    if (!programProgress || !program) return 0;

    const totalExercises = program.sections.reduce(
      (sum, s) =>
        sum +
        s.subsections.reduce((ssSum, ss) => ssSum + ss.exercises.length, 0),
      0
    );

    const numberAchievements = Object.values(programProgress.exercises)
      .flatMap((ex) => Object.values(ex))
      .filter(Boolean).length;

    if (totalExercises === 0) return 0;

    const result = (numberAchievements * 100) / (totalExercises * 3);
    return Math.round(result * 100) / 100;
  }
);

export const selectSectionProgress = createSelector(
  [
    (state: RootState, programId: number) =>
      selectProgramProgressById(state, programId),
    (_state: RootState, _pId: number, sectionId: number) => sectionId,
    (state: RootState) => state.programs.items,
  ],
  (programProgress, sectionId, programs) => {
    if (!programProgress || !programs.length) return 0;

    const program = programs.find((p) => p.id === programProgress.programId);
    const section = program?.sections.find((s) => s.id === sectionId);

    if (!section) return 0;

    const exerciseIds = new Set(
      section.subsections.flatMap((sub) => sub.exercises.map((e) => e.id))
    );

    return calculatingUnitProgress(exerciseIds, programProgress);
  }
);

export const selectSubsectionProgress = createSelector(
  [
    (state: RootState, programId: number) =>
      selectProgramProgressById(state, programId),
    (_state: RootState, _pId: number, sectionId: number) => sectionId,
    (_state: RootState, _pId: number, _sId: number, subsectionId: number) =>
      subsectionId,
    (state: RootState) => state.programs.items,
  ],
  (programProgress, sectionId, subsectionId, programs) => {
    if (!programProgress || !programs.length) return 0;

    const program = programs.find((p) => p.id === programProgress.programId);
    const subsection = program?.sections
      .find((s) => s.id === sectionId)
      ?.subsections.find((ss) => ss.id === subsectionId);

    if (!subsection) return 0;

    const exerciseIds = new Set(subsection.exercises.map((e) => e.id));

    return calculatingUnitProgress(exerciseIds, programProgress);
  }
);

export const selectExerciseProgress = createSelector(
  [
    (state: RootState, programId: number) =>
      selectProgramProgressById(state, programId),
    (_state: RootState, _pId: number, exerciseId: number) => exerciseId,
  ],
  (programProgress, exerciseId) => {
    const exercise = programProgress?.exercises[exerciseId];
    return exercise ?? INIT_PROGRESS;
  }
);
