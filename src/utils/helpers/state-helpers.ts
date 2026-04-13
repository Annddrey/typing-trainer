export const handleBlur = <T extends Record<string, boolean>>(
  field: keyof T,
  setTouched: React.Dispatch<React.SetStateAction<T>>
) => setTouched((prev) => ({ ...prev, [field]: true }));

export const setTimedState = (
  stateSetter: React.Dispatch<React.SetStateAction<boolean>>,
  settingState: boolean,
  delayMs: number,
  prevTimer?: ReturnType<typeof setTimeout> | null
): ReturnType<typeof setTimeout> => {
  if (prevTimer !== null && prevTimer !== undefined) {
    clearTimeout(prevTimer);
  }

  stateSetter(settingState);

  return setTimeout(() => stateSetter((prev) => !prev), delayMs);
};

export const setDelayedState = <StateType>(
  stateSetter: React.Dispatch<React.SetStateAction<StateType>>,
  value: StateType,
  delayMs: number,
  prevTimer?: ReturnType<typeof setTimeout> | null
): ReturnType<typeof setTimeout> => {
  if (prevTimer !== null && prevTimer !== undefined) clearTimeout(prevTimer);
  return setTimeout(() => stateSetter(value), delayMs);
};
