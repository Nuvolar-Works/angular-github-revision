import { createFeatureSelector, createSelector } from '@ngrx/store';

import { UserDetailsState } from './user-details.reducer';

export const getUserDetailsState = createFeatureSelector<UserDetailsState>('userDetails');

export const getDetailsLoadingState = createSelector(
	getUserDetailsState,
	(state: UserDetailsState) => state.isUserInfoLoading
);

export const getUserInfo = createSelector(
	getUserDetailsState,
	(state: UserDetailsState) => state.userInfo
);
