import { useAppSelector } from '@/app/hooks';
import { setKeyboardSettings } from '@/features/settings/keyboard/keyboard-settings-slice';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';

function useScreenKeyboardSettings() {
  const dispatch = useDispatch();
  const { _persist, ...savedSettings } = useAppSelector(
    (state) => state.keyboardSettings
  );
  const [currentSetttings, setCurrentSettings] =
    useState<KeyboardSettings>(savedSettings);

  const savedSettingsRef = useRef(savedSettings);
  const currentSetttingsRef = useRef(currentSetttings);

  useEffect(() => {
    savedSettingsRef.current = savedSettings;
    currentSetttingsRef.current = currentSetttings;
  }, [savedSettings, currentSetttings]);

  const changeSettingHandler = useCallback((newSettings: KeyboardSettings) => {
    setCurrentSettings(newSettings);
  }, []);

  const saveSettingHandler = useCallback(() => {
    dispatch(setKeyboardSettings(currentSetttingsRef.current));
  }, []);

  const cancelSettingHandler = useCallback(() => {
    setCurrentSettings(savedSettingsRef.current);
  }, []);

  return {
    currentSetttings,
    changeSettingHandler,
    saveSettingHandler,
    cancelSettingHandler,
  };
}

export default useScreenKeyboardSettings;
