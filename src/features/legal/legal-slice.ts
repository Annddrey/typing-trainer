import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { PendingExercise } from './types';

interface LegalState {
  isAcceptancePopupOpen: boolean;
  pendingExercise: PendingExercise | null;
}

const initialState: LegalState = {
  isAcceptancePopupOpen: false,
  pendingExercise: null,
};

const legalSlice = createSlice({
  name: 'legal',
  initialState,

  reducers: {
    openLegalAcceptancePopup: (
      state,
      action: PayloadAction<PendingExercise | undefined>
    ) => {
      state.isAcceptancePopupOpen = true;

      if (action.payload !== undefined) {
        state.pendingExercise = action.payload;
      }
    },

    closeLegalAcceptancePopup: (state) => {
      state.isAcceptancePopupOpen = false;
      state.pendingExercise = null;
    },
  },
});

export const { openLegalAcceptancePopup, closeLegalAcceptancePopup } =
  legalSlice.actions;

export default legalSlice.reducer;
