export const handleBlur = <T extends Record<string, boolean>>(
  setTouched: React.Dispatch<React.SetStateAction<T>>,
  field: keyof T
) => setTouched((prev) => ({ ...prev, [field]: true }));

export const setTimedState = <T>(
  stateSetter: React.Dispatch<React.SetStateAction<T>>,
  activeState: T,
  restState: T,
  delayMs: number,
  prevTimer?: ReturnType<typeof setTimeout> | null
): ReturnType<typeof setTimeout> => {
  if (prevTimer !== null && prevTimer !== undefined) {
    clearTimeout(prevTimer);
  }

  stateSetter(activeState);

  return setTimeout(() => stateSetter(restState), delayMs);
};

export const setDelayedState = <StateType>(
  stateSetter: React.Dispatch<React.SetStateAction<StateType>>,
  value: StateType,
  delayMs: number,
  prevTimer?: ReturnType<typeof setTimeout> | null
): ReturnType<typeof setTimeout> => {
  if (prevTimer !== null && prevTimer !== undefined) clearTimeout(prevTimer);

  return setTimeout(() => {
    stateSetter(value);
  }, delayMs);
};
