import {
	ROUTER_CANCEL,
	ROUTER_ERROR,
	ROUTER_NAVIGATION
} from '@ngrx/router-store';
import { RouterRootState, RouterStateUrl } from './router.state';

import { AppState } from '../store';

export function getRouterURLHelper(routerInfo: RouterRootState) {
	const routerStateObj: RouterStateUrl | null = routerInfo
		? routerInfo.state
		: null;
	return routerStateObj ? routerStateObj.url : '';
}

export function getQueryParamsHelper(routerInfo: RouterRootState) {
	if (!routerInfo) {
		return {};
	}

	const routerStateObj: RouterStateUrl = routerInfo.state;
	return routerStateObj ? routerStateObj.queryParams : null;
}

export function getParamsHelper(routerInfo: RouterRootState) {
	if (!routerInfo) {
		return {};
	}

	const routerStateObj: RouterStateUrl = routerInfo.state;
	return routerStateObj ? routerStateObj.params : null;
}

/**
 * METAREDUCER'S HELPER
 * First: Checks if action.type is of a router navigation happening, in order to set a preCancelState
 * Last: In case type is of an unsuccessful navigation, build the payload with the previous state
 */
export function checkRouterActionType(
	state: AppState,
	action: any,
	preCancelState: RouterStateUrl
): { currentAction: any; preCancelState: RouterStateUrl } {
	let currentAction = action;

	if (state && state.router && action.type === ROUTER_NAVIGATION) {
		preCancelState = state.router.state;
	}

	if (action.type === ROUTER_CANCEL || action.type === ROUTER_ERROR) {
		currentAction = {
			...action,
			payload: {
				...action.payload,
				routerState: preCancelState
			}
		};
	}

	return { currentAction, preCancelState };
}

