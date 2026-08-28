import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: KeyboardSettings = {
  isFingerColoring: true,
  isShowCurrentKey: true,
  isShowKeyboard: true,
};

const keyboardSettingsSlice = createSlice({
  name: 'keyboardSettings',
  initialState,
  reducers: {
    setKeyboardSettings: (_, action: PayloadAction<KeyboardSettings>) => {
      return action.payload;
    },
  },
});

export const { setKeyboardSettings } = keyboardSettingsSlice.actions;
export default keyboardSettingsSlice.reducer;
