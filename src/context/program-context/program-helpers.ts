export const getAllExercises = (
  program: TypingProgram | null | undefined
): Exercise[] => {
  if (!program) return [];

  return program.sections.flatMap((section) =>
    section.subsections.flatMap((subsection) => subsection.exercises)
  );
};

export const buildExerciseById = (
  exercises: Exercise[]
): Map<number, Exercise> => {
  const exerciseById = new Map<number, Exercise>();
  exercises.forEach((exercise) => {
    exerciseById.set(exercise.id, exercise);
  });

  return exerciseById;
};

export const getNextExerciseId = (
  exercises: Exercise[],
  currentExerciseId: number | null
): number | null => {
  if (exercises.length === 0) return null;
  if (currentExerciseId == null) return exercises[0].id;

  const currentIndex = exercises.findIndex(
    (exercise) => exercise.id === currentExerciseId
  );

  if (currentIndex === -1 || currentIndex === exercises.length - 1) {
    return exercises[0].id;
  }

  return exercises[currentIndex + 1].id;
};
