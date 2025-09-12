import { AppState, initialAppState } from '../../store';

import { ActionReducer } from '@ngrx/store';
import { RouterStateUrl } from './router.state';
import { checkRouterActionType } from './router.helpers';

/**
 * Redux store don't update the router state value when routing is canceled by a guard,
 * with this metareducer we update the store with the previous state
 */
export function fixRouterStoreCancel(
	reducer: ActionReducer<AppState>
): ActionReducer<AppState> {
	/**
	 * This variable is defined out of the return function in order to keep it alive during the app lifecycle
	 */
	let preCancelState: RouterStateUrl;

	return function(state: AppState = initialAppState, action: any): AppState {
		const checkActionResult: {
			currentAction: any;
			preCancelState: RouterStateUrl;
		} = checkRouterActionType(state, action, preCancelState);

		preCancelState = checkActionResult.preCancelState;

		return reducer(state, checkActionResult.currentAction);
	};
}
