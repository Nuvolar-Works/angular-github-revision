import { createAction, props } from '@ngrx/store';

import { User } from '@shared/models';

export const SEARCH_USER = '[USER] SEARCH USER';
export const SEARCH_USER_SUCCESS = '[USER] SEARCH USER SUCCESS';
export const SEARCH_USER_FAILURE = '[USER] SEARCH USER FAILURE';

export const searchUser = createAction(SEARCH_USER,
	props<{ searchValue: string }>()
);
export const searchUserSuccess = createAction(
	SEARCH_USER_SUCCESS,
	props<{ userList: User[] }>()
);

export const searchUserFailure = createAction(
	SEARCH_USER_FAILURE,
	props<{ payload: any }>()
);

