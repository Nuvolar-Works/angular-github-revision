import * as userActions from './user.actions';

import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter } from '@ngrx/entity';

import { User } from '@shared/models';

export const userAdapter = createEntityAdapter<User>();

export interface UserState extends EntityState<User>{
	isUserListLoading: boolean;
}

const initialState: UserState = userAdapter.getInitialState({
	isUserListLoading: false
	
});

export const initialUserState = initialState;

const userReducerFn = createReducer(
	initialState,
	on(userActions.searchUser, (state) => ({
		...state,
		isUserListLoading: true
	})),
	on(userActions.searchUserSuccess, (state, { userList }) => userAdapter.setAll(userList, {
			...state,
			isUserListLoading: false
		})),
	on(userActions.searchUserFailure, (state, { payload }) => ({
		...state,
		isUserListLoading: false
	})),
);

export function userReducer(state: UserState | undefined, action: Action) {
	return userReducerFn(state, action);
}
