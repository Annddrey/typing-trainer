export const textSeparation = (str: string, maxSymbols: number) => {
  if (maxSymbols <= 0 || !str) return [];

  const cleanString = str.replace(/\s+/g, ' ').trim();

  return cleanString.match(/[^ ]+ ?/g) || [];
};
