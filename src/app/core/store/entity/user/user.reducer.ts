import * as userActions from './user.actions';

import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter } from '@ngrx/entity';

import { User } from '@shared/models';

export const userAdapter = createEntityAdapter<User>();

export interface UserState extends EntityState<User> {
	isUserListLoading: boolean;
	isUserListLoaded: boolean;
	currentPage: number;
	searchValue: string;
	totalResults: number;
}

const initialState: UserState = userAdapter.getInitialState({
	isUserListLoading: false,
	isUserListLoaded: false,
	currentPage: 0,
	searchValue: '',
	totalResults: 0
});

export const initialUserState = initialState;

const userReducerFn = createReducer(
	initialState,
	on(userActions.searchUser, (state, { searchValue }) => ({
		...state,
		isUserListLoading: true,
		searchValue
	})),
	on(userActions.searchUserSuccess, (state, { userList, totalResults }) =>
		userAdapter.setAll(userList, {
			...state,
			isUserListLoading: false,
			isUserListLoaded: true,
			currentPage: 1,
			totalResults
		})
	),
	on(userActions.searchUserFailure, (state, { payload }) => ({
		...state,
		isUserListLoading: false
	})),
	on(userActions.loadMoreUsers, (state, { pageNum }) => ({
		...state,
		isUserListLoading: true,
		currentPage: pageNum
	})),
	on(userActions.loadMoreUsersSuccess, (state, { userList }) =>
		userAdapter.addMany(userList, {
			...state,
			isUserListLoading: false
		})
	),
	on(userActions.loadMoreUsersFailure, (state, { payload }) => ({
		...state,
		isUserListLoading: false
	})),
	on(userActions.clearUserList, (state) =>
		userAdapter.removeAll({
			...state,
			currentPage: 0,
			totalResults: 0,
			searchValue: ''
		})
	)
);

export function userReducer(state: UserState | undefined, action: Action) {
	return userReducerFn(state, action);
}
