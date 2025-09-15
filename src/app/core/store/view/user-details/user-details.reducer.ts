import * as userActions from './user-details.actions';

import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter } from '@ngrx/entity';

import { UserDetails } from '@shared/models';

export const userDetailsAdapter = createEntityAdapter<UserDetails>();

export interface UserDetailsState extends EntityState<UserDetails>{
	isUserInfoLoading: boolean;
	userInfo: UserDetails | null;
}

const initialState: UserDetailsState = userDetailsAdapter.getInitialState({
	isUserInfoLoading: false,
	userInfo: null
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
	on(userActions.loadUserDetailsFailure, (state, { payload }) => ({
		...state,
		isUserInfoLoading: false
	}))
);

export function userDetailsReducer(state: UserDetailsState | undefined, action: Action) {
	return userReducerFn(state, action);
}
