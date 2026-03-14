import { Dispatch, SetStateAction } from 'react';

export const setTimedState = (
  stateSetter: Dispatch<SetStateAction<boolean>>,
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
  stateSetter: Dispatch<SetStateAction<StateType>>,
  value: StateType,
  delayMs: number,
  prevTimer?: ReturnType<typeof setTimeout> | null
): ReturnType<typeof setTimeout> => {
  if (prevTimer !== null && prevTimer !== undefined) clearTimeout(prevTimer);
  return setTimeout(() => stateSetter(value), delayMs);
};
