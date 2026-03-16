export const calculateResults = (
  prev: ExerciseProgress,
  mistakes: number,
  speed: number,
  goals: ExerciseGoals
): ExerciseProgress => ({
  minMistakes: prev.minMistakes || mistakes <= goals.minMistakes,
  noMistakes: prev.noMistakes || mistakes === 0,
  targetSpeed: prev.targetSpeed || speed >= goals.targetSpeed,
});
