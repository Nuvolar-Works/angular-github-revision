import { createFeatureSelector, createSelector } from '@ngrx/store';

import { UserDetailsState } from './user-details.reducer';

export const getUserDetailsState =
	createFeatureSelector<UserDetailsState>('userDetails');

export const getDetailsLoadingState = createSelector(
	getUserDetailsState,
	(state: UserDetailsState) => state.isUserInfoLoading
);

export const getReposLoadingState = createSelector(
	getUserDetailsState,
	(state: UserDetailsState) => state.isUserReposLoading
);

export const getFollowersLoadingState = createSelector(
	getUserDetailsState,
	(state: UserDetailsState) => state.isUserFollowersLoading
);

export const getUserInfo = createSelector(
	getUserDetailsState,
	(state: UserDetailsState) => state.userInfo
);
export const getUserRepos = createSelector(
	getUserDetailsState,
	(state: UserDetailsState) => state.userRepos
);
export const getUserFollowers = createSelector(
	getUserDetailsState,
	(state: UserDetailsState) => state.userFollowers
);
