import * as userActions from './user.actions';

import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter } from '@ngrx/entity';

import { User } from '@shared/models';

export const userAdapter = createEntityAdapter<User>();

export interface UserState extends EntityState<User>{
	userId: number;
	userName: string;
}

const initialState: UserState = userAdapter.getInitialState({
	userId: 0,
	userName: '',
	
});

export const initialUserState = initialState;

const userReducerFn = createReducer(
	initialState,
	on(userActions.searchUser, (state) => ({
		...state
	})),
	on(userActions.searchUserSuccess, (state, { userList }) => ({
		...state,
		...userList
	})),
	on(userActions.searchUserFailure, (state, { payload }) => ({
		...state,
		payload
	})),
);

export function userReducer(state: UserState | undefined, action: Action) {
	return userReducerFn(state, action);
}
