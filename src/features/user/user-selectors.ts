import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '@/components/app/store';

const userState = (state: RootState) => state.user.user;

export const selectUser = createSelector([userState], (user) => user);
