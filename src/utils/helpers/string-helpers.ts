export const wrapText = (str: string, maxSymbols: number) => {
  if (maxSymbols <= 0 || !str) return [];

  const words = str.replace(/\n/g, ' ').split(' ');
  const lines = [];
  let currentLine = '';

  for (const word of words) {
    if (word === '') continue;

    const potentialLine = currentLine ? `${currentLine} ${word}` : word;

    if (potentialLine.length <= maxSymbols) currentLine = potentialLine;
    else {
      if (currentLine) lines.push(currentLine + '\n');
      currentLine = word;
    }
  }

  if (currentLine) lines.push(currentLine + '\n');

  return lines;
};
