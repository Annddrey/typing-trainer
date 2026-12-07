export const typingAccuracy = (
  correctChars: number,
  mistakes: number
): number => {
  const totalKeystrokes = correctChars + mistakes;

  if (totalKeystrokes === 0) return 0;

  return Math.round((correctChars / totalKeystrokes) * 10000) / 100;
};
