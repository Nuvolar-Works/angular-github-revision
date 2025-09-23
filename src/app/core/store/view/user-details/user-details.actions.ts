import { UserDetails, UserFollower, UserRepository } from '@shared/models';
import { createAction, props } from '@ngrx/store';

export const LOAD_USER_DETAILS = '[USER] LOAD USER DETAILS';
export const LOAD_USER_DETAILS_SUCCESS = '[USER] LOAD USER DETAILS SUCCESS';
export const LOAD_USER_DETAILS_FAILURE = '[USER] LOAD USER DETAILS FAILURE';

export const LOAD_USER_REPOS = '[USER] LOAD USER REPOSITORIES';
export const LOAD_USER_REPOS_SUCCESS = '[USER] LOAD USER REPOSITORIES SUCCESS';
export const LOAD_USER_REPOS_FAILURE = '[USER] LOAD USER REPOSITORIES FAILURE';

export const LOAD_USER_FOLLOWERS = '[USER] LOAD USER FOLLOWERS';
export const LOAD_USER_FOLLOWERS_SUCCESS = '[USER] LOAD USER FOLLOWERS SUCCESS';
export const LOAD_USER_FOLLOWERS_FAILURE = '[USER] LOAD USER FOLLOWERS FAILURE';

export const CLEAR_USER_INFO = '[USER] CLEAR USER INFO';

export const loadUserDetails = createAction(
	LOAD_USER_DETAILS,
	props<{ userLogin: string }>()
);
export const loadUserDetailsSuccess = createAction(
	LOAD_USER_DETAILS_SUCCESS,
	props<{ userDetails: UserDetails }>()
);
export const loadUserDetailsFailure = createAction(
	LOAD_USER_DETAILS_FAILURE,
	props<{ payload: any }>()
);

export const loadUserRepositories = createAction(
	LOAD_USER_REPOS,
	props<{ userLogin: string }>()
);
export const loadUserRepositoriesSuccess = createAction(
	LOAD_USER_REPOS_SUCCESS,
	props<{ userRepos: UserRepository[] }>()
);
export const loadUserRepositoriesFailure = createAction(
	LOAD_USER_REPOS_FAILURE,
	props<{ payload: any }>()
);

export const loadUserFollowers = createAction(
	LOAD_USER_FOLLOWERS,
	props<{ userLogin: string }>()
);
export const loadUserFollowersSuccess = createAction(
	LOAD_USER_FOLLOWERS_SUCCESS,
	props<{ userFollowers: UserFollower[] }>()
);
export const loadUserFollowersFailure = createAction(
	LOAD_USER_FOLLOWERS_FAILURE,
	props<{ payload: any }>()
);
export const clearUserInfo = createAction(CLEAR_USER_INFO);
