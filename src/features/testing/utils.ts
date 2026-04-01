export const updateTextIds = (textIds: TextIds) => {
  const idsAndTime = Object.entries(textIds);
  if (idsAndTime.length === 0) return;
  let lifetime = 0;
  const updatedIds = idsAndTime.map(([id, time]) => {
    lifetime = Date.now() - time;
  });

  return lifetime;
};
