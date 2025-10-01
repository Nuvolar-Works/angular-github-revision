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

export const getLoadedState = createSelector(
	getUserState,
	(state: UserState) => state.isUserListLoaded
);

export const getCurrentPage = createSelector(
	getUserState,
	(state: UserState) => state.currentPage
);

export const getCurrentSearchValue = createSelector(
	getUserState,
	(state: UserState) => state.searchValue
);

export const getPageLimitState = createSelector(
	getUserState,
	getTotalUsers,
	(state: UserState, totalUsers: number) => {
		return state?.totalResults === totalUsers;
	}
);
