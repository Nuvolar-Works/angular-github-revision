import {
	ROUTER_CANCEL,
	ROUTER_ERROR,
	ROUTER_NAVIGATION
} from '@ngrx/router-store';
import {
	checkRouterActionType,
	getParamsHelper,
	getQueryParamsHelper,
	getRouterURLHelper
} from './router.helpers';

import { AppState } from '../store';
import { RouterStateUrl } from './router.state';

const mockStateNoQueryParams: RouterStateUrl = {
	url: '/legs',
	queryParams: {},
	params: {}
};

const mockStateWithQueryParams: RouterStateUrl = {
	url: '/legs?id=131&xp=false',
	queryParams: {
		id: 31,
		xp: false
	},
	params: {
		someParam: true,
		anotherParam: false
	}
};

const getRouterStore = (routerStateUrl: RouterStateUrl) => ({
	state: routerStateUrl,
	navigationId: 1
});

const mockAppState: Partial<AppState> = {
	router: { state: mockStateNoQueryParams, navigationId: 1 }
};

describe('Helpers: Router Selector', () => {
	describe('getRouterURLHelper()', () => {
		it('should return the current url if routerInfo is defined', () => {
			expect(
				getRouterURLHelper(getRouterStore(mockStateNoQueryParams))
			).toBe('/legs');
		});
		it('should return empty if routerInfo state is not defined', () => {
			expect(getRouterURLHelper(getRouterStore(null))).toBe('');
		});
		it('should return empty when the whole routerInfo is not defined', () => {
			expect(getRouterURLHelper(null)).toBe('');
		});
	});

	describe('getQueryParamsHelper()', () => {
		it('should return the QueryParams out from the object state', () => {
			expect(
				getQueryParamsHelper(getRouterStore(mockStateWithQueryParams))
			).toBe(mockStateWithQueryParams.queryParams);
		});
		it('should return empty object if routerInfo is not defined', () => {
			expect(getQueryParamsHelper(null)).toEqual({});
		});
	});

	describe('getParamsHelper()', () => {
		it('should return the params out from the object state', () => {
			expect(
				getParamsHelper(getRouterStore(mockStateWithQueryParams))
			).toBe(mockStateWithQueryParams.params);
		});
		it('should return empty object if routerInfo is not defined', () => {
			expect(getParamsHelper(null)).toEqual({});
		});
	});

	describe('checkRouterActionType()', () => {
		let mockPreCancelState;
		let mockRouterAction;

		beforeEach(() => {
			mockPreCancelState = mockStateNoQueryParams;
		});
		describe('when is of a normal router navigation', () => {
			beforeEach(() => {
				mockRouterAction = {
					type: ROUTER_NAVIGATION,
					payload: 'a payload'
				};
			});

			it('should return as preCancelState the current router state if the action type is a normal router navigation', () => {
				expect(
					checkRouterActionType(
						mockAppState as AppState,
						mockRouterAction,
						mockPreCancelState
					).preCancelState
				).toEqual(mockPreCancelState);
			});

			it('should return as currentAction the action that was passed by parameter', () => {
				expect(
					checkRouterActionType(
						mockAppState as AppState,
						mockRouterAction,
						mockPreCancelState
					).currentAction
				).toEqual(mockRouterAction);
			});
		});

		describe('when is of a ERROR navigation', () => {
			beforeEach(() => {
				mockRouterAction = {
					type: ROUTER_ERROR,
					payload: {
						fakeId: 1
					}
				};
			});

			it('should return as currentAction the same action but with the payload including the routerState with preCancelState', () => {
				expect(
					checkRouterActionType(
						mockAppState as AppState,
						mockRouterAction,
						mockPreCancelState
					).currentAction
				).toEqual({
					type: ROUTER_ERROR,
					payload: {
						fakeId: 1,
						routerState: mockPreCancelState
					}
				});
			});

			it('should return the PreCancelState as it came on the function parameter', () => {
				expect(
					checkRouterActionType(
						mockAppState as AppState,
						mockRouterAction,
						mockPreCancelState
					).preCancelState
				).toEqual(mockPreCancelState);
			});
		});

		describe('when is of a CANCELLED navigation', () => {
			beforeEach(() => {
				mockRouterAction = {
					type: ROUTER_CANCEL,
					payload: { fakeId: 1 }
				};
			});

			it('should return as currentAction the same action but with the payload including the routerState with preCancelState', () => {
				expect(
					checkRouterActionType(
						mockAppState as AppState,
						mockRouterAction,
						mockPreCancelState
					).currentAction
				).toEqual({
					type: ROUTER_CANCEL,
					payload: {
						fakeId: 1,
						routerState: mockPreCancelState
					}
				});
			});

			it('should return the PreCancelState as it came on the function parameter', () => {
				expect(
					checkRouterActionType(
						mockAppState as AppState,
						mockRouterAction,
						mockPreCancelState
					).preCancelState
				).toEqual(mockPreCancelState);
			});
		});
	});
});
