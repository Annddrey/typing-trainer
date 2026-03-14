import { useCallback, useRef, useState } from 'react';

function useOnscreenKeyboardSettings() {
  const [keyboardSettings, setKeyboardSettings] = useState<KeyboardSettings>({
    isFingerColoring: true,
    isShowCurrentKey: true,
    isShowKeyboard: true,
  });

  const originalSettingsStatesRef = useRef(keyboardSettings);

  const changeSettingHandler = useCallback(
    (newSettings: KeyboardSettings) => {
      setKeyboardSettings(newSettings);
    },
    [setKeyboardSettings]
  );

  const saveSettingHandler = useCallback(() => {
    originalSettingsStatesRef.current = keyboardSettings;
  }, [keyboardSettings]);

  const cancelSettingHandler = useCallback(() => {
    if (originalSettingsStatesRef.current !== keyboardSettings)
      setKeyboardSettings(originalSettingsStatesRef.current);
  }, [keyboardSettings]);

  return {
    keyboardSettings,
    changeSettingHandler,
    saveHandler: saveSettingHandler,
    cancelSettingHandler,
  };
}

export default useOnscreenKeyboardSettings;
