export const calculatingUnitProgress = (
  allExerciseIdsInUnit: Set<number>,
  programProgress: ProgramProgress
) => {
  const subsectionExercises = Object.entries(programProgress.exercises).filter(
    ([id]) => allExerciseIdsInUnit.has(Number(id))
  );

  const sumProgress = subsectionExercises.reduce((total, [, progress]) => {
    if (progress.minMistakes) total++;
    if (progress.noMistakes) total++;
    if (progress.targetSpeed) total++;
    return total;
  }, 0);

  if (allExerciseIdsInUnit.size === 0) return 0;
  const result = (sumProgress * 100) / (allExerciseIdsInUnit.size * 3);
  return Math.round(result) / 100;
};

export const countExercises = (program: TypingProgram) => {
  let total = 0;
  for (const section of program.sections) {
    for (const subsection of section.subsections) {
      total += subsection.exercises.length;
    }
  }
  return total;
};
