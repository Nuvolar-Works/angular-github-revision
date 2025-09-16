import * as fromUser from './entity/user';
import * as fromUserDetails from './view/user-details';

import { ActionReducerMap } from '@ngrx/store';

export interface AppState {
	user: fromUser.UserState;
	userDetails: fromUserDetails.UserDetailsState;
}

// Combine here all reducers
export const AppReducers: ActionReducerMap<AppState> = {
	user: fromUser.userReducer,
	userDetails: fromUserDetails.userDetailsReducer
};

// Place effects here
export const AppEffects = [
	fromUser.UserEffects,
	fromUserDetails.UserDetailsEffects
];

// Add initialAppState for fallback
export const initialAppState: AppState = {
	user: fromUser.initialUserState,
	userDetails: fromUserDetails.initialUserDetailsState
};
