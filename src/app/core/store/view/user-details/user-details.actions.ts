import { User, UserDetails } from '@shared/models';
import { createAction, props } from '@ngrx/store';

export const LOAD_USER_DETAILS = '[USER] LOAD USER DETAILS';
export const LOAD_USER_DETAILS_SUCCESS = '[USER] LOAD USER DETAILS SUCCESS';
export const LOAD_USER_DETAILS_FAILURE = '[USER] LOAD USER DETAILS FAILURE';

export const loadUserDetails = createAction(LOAD_USER_DETAILS,
	props<{ userLogin: string }>()
);
export const loadUserDetailsSuccess = createAction(
	LOAD_USER_DETAILS_SUCCESS,
	props<{ userDetails: UserDetails}>()
);

export const loadUserDetailsFailure = createAction(
	LOAD_USER_DETAILS_FAILURE,
	props<{ payload: any }>()
);
