import { persistReducer } from 'redux-persist';
import storage from './keyboard-settings-storage';

import keyboardSettingsReducer from './keyboard-settings-slice';

const keyboardSettingsPersistConfig = {
  key: 'keyboardSettings',
  storage,
};

export const persistedKeyboardSettingsReducer = persistReducer(
  keyboardSettingsPersistConfig,
  keyboardSettingsReducer
);
