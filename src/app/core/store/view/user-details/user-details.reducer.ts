import * as userActions from './user-details.actions';

import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter } from '@ngrx/entity';
import { UserDetails, UserFollower, UserRepository } from '@shared/models';

export const userDetailsAdapter = createEntityAdapter<UserDetails>();

export interface UserDetailsState extends EntityState<UserDetails> {
	isUserInfoLoading: boolean;
	isUserReposLoading: boolean;
	isUserFollowersLoading: boolean;
	userInfo: UserDetails | null;
	userRepos: UserRepository[] | null;
	userFollowers: UserFollower[] | null;
}

const initialState: UserDetailsState = userDetailsAdapter.getInitialState({
	isUserInfoLoading: false,
	isUserReposLoading: false,
	isUserFollowersLoading: false,
	userInfo: null,
	userRepos: null,
	userFollowers: null
});

export const initialUserDetailsState = initialState;

const userReducerFn = createReducer(
	initialState,
	on(userActions.loadUserDetails, (state) => ({
		...state,
		isUserInfoLoading: true
	})),
	on(userActions.loadUserDetailsSuccess, (state, { userDetails }) => ({
		...state,
		userInfo: userDetails,
		isUserInfoLoading: false
	})),
	on(userActions.loadUserRepositories, (state) => ({
		...state,
		isUserReposLoading: true
	})),
	on(userActions.loadUserRepositoriesSuccess, (state, { userRepos }) => ({
		...state,
		userRepos,
		isUserReposLoading: false
	})),
	on(userActions.loadUserFollowers, (state) => ({
		...state,
		isUserFollowersLoading: true
	})),
	on(userActions.loadUserFollowersSuccess, (state, { userFollowers }) => ({
		...state,
		userFollowers,
		isUserFollowersLoading: false
	})),
	on(
		userActions.loadUserDetailsFailure,
		userActions.loadUserRepositoriesFailure,
		userActions.loadUserFollowersFailure,
		(state, { payload }) => ({
			...state,
			isUserInfoLoading: false,
			isUserReposLoading: false,
			isUserFollowersLoading: false
		})
	),
	on(userActions.clearUserInfo, (state) => ({
		...state,
		userInfo: null,
		userRepos: null,
		userFollowers: null
	}))
);

export function userDetailsReducer(
	state: UserDetailsState | undefined,
	action: Action
) {
	return userReducerFn(state, action);
}
