export const calculateResults = (
  prev: ExerciseProgress,
  results: ExerciseResault,
  goals: ExerciseGoals
): ExerciseProgress => ({
  minMistakes: prev.minMistakes || results.mistakes <= goals.minMistakes,
  noMistakes: prev.noMistakes || results.mistakes === 0,
  targetSpeed: prev.targetSpeed || results.speed >= goals.targetSpeed,
});
