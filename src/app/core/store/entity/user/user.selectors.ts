import { UserState, userAdapter } from './user.reducer';
import { createFeatureSelector, createSelector } from '@ngrx/store';

export const getUserState = createFeatureSelector<UserState>('user');
export const {
	selectIds: getUserIds,
	selectEntities: getUserEntities,
	selectAll: getAllUsers,
	selectTotal: getTotalUsers
} = userAdapter.getSelectors(getUserState);

export const getLoadingState = createSelector(
	getUserState,
	(state: UserState) => state.isUserListLoading
);
