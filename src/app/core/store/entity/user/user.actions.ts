import { createAction, props } from '@ngrx/store';

import { User } from '@shared/models';

export const SEARCH_USER = '[USER] SEARCH USER';
export const SEARCH_USER_SUCCESS = '[USER] SEARCH USER SUCCESS';
export const SEARCH_USER_FAILURE = '[USER] SEARCH USER FAILURE';
export const LOAD_MORE_USERS = '[USER] LOAD MORE USERS';
export const LOAD_MORE_USERS_SUCCESS = '[USER] LOAD MORE USERS SUCCESS';
export const LOAD_MORE_USERS_FAILURE = '[USER] LOAD MORE USERS FAILURE';
export const CLEAR_USER_LIST = '[USER] CLEAR USER LIST';

export const searchUser = createAction(
	SEARCH_USER,
	props<{ searchValue: string }>()
);
export const searchUserSuccess = createAction(
	SEARCH_USER_SUCCESS,
	props<{ userList: User[]; totalResults: number }>()
);

export const searchUserFailure = createAction(
	SEARCH_USER_FAILURE,
	props<{ payload: any }>()
);

export const loadMoreUsers = createAction(
	LOAD_MORE_USERS,
	props<{ pageNum: number }>()
);
export const loadMoreUsersSuccess = createAction(
	LOAD_MORE_USERS_SUCCESS,
	props<{ userList: User[] }>()
);

export const loadMoreUsersFailure = createAction(
	LOAD_MORE_USERS_FAILURE,
	props<{ payload: any }>()
);

export const clearUserList = createAction(CLEAR_USER_LIST);
