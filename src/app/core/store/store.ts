import * as fromRouter from '@ngrx/router-store';
import * as fromUser from './entity/user';
import * as fromUserDetails from './view/user-details';

import {
	ActivatedRouteSnapshot,
	Params,
	RouterStateSnapshot
} from '@angular/router';

import { ActionReducerMap } from '@ngrx/store';
import { RouterStateUrl } from './router';

export interface AppState {
	router: fromRouter.RouterReducerState<RouterStateUrl>;
	//core: fromCore.CoreState;	
	user: fromUser.UserState;
	userDetails: fromUserDetails.UserDetailsState;
}

// Combine here all reducers
export const AppReducers: ActionReducerMap<AppState> = {
	router: fromRouter.routerReducer,
	//core: fromCore.coreReducer,
	user: fromUser.userReducer,
	userDetails: fromUserDetails.userDetailsReducer,
};

// Place effects here
export const AppEffects = [
	//fromCore.CoreEffects,	
	fromUser.UserEffects,
	fromUserDetails.UserDetailsEffects
];

// Add initialAppState for fallback
export const initialAppState: AppState = {
  router: null as any, // or provide a valid initial router state
  user: fromUser.initialUserState,
  userDetails: fromUserDetails.initialUserDetailsState
};

/**
 * Custom serializer to map the router state and only return url, queryparams and params
 */
export class CustomSerializer
	implements fromRouter.RouterStateSerializer<RouterStateUrl>
{
	serialize(routerState: RouterStateSnapshot): RouterStateUrl {
		const { url } = routerState;
		const { queryParams } = routerState.root;
		let state: ActivatedRouteSnapshot = routerState.root;
		const params: Params = {};
		// get all the params from the activated router snapshot
		while (state.firstChild) {
			// get the params from the route snapshot
			for (const key of Object.keys(state.firstChild.params)) {
				params[key] = state.firstChild.params[key];
			}
			state = state.firstChild;
		}
		return { url, queryParams, params };
	}
}

