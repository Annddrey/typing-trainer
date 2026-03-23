import { useCallback, useEffect, useRef, useState } from 'react';

function useOnscreenKeyboardSettings() {
  const [keyboardSettings, setKeyboardSettings] = useState<KeyboardSettings>({
    isFingerColoring: true,
    isShowCurrentKey: true,
    isShowKeyboard: true,
  });

  const savedSettingsRef = useRef(keyboardSettings);
  const currentSettingsRef = useRef(keyboardSettings);

  useEffect(() => {
    currentSettingsRef.current = keyboardSettings;
  }, [keyboardSettings]);

  const changeSettingHandler = useCallback((newSettings: KeyboardSettings) => {
    setKeyboardSettings(newSettings);
  }, []);

  const saveSettingHandler = useCallback(() => {
    savedSettingsRef.current = currentSettingsRef.current;
  }, []);

  const cancelSettingHandler = useCallback(() => {
    setKeyboardSettings(savedSettingsRef.current);
  }, []);

  return {
    keyboardSettings,
    changeSettingHandler,
    saveSettingHandler,
    cancelSettingHandler,
  };
}

export default useOnscreenKeyboardSettings;
