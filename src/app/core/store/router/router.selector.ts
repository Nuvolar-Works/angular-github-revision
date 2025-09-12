import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
	getParamsHelper,
	getQueryParamsHelper,
	getRouterURLHelper
} from './router.helpers';

import { RouterRootState } from './router.state';

// The methods are isolated in a helpers file so they are easier to be tested

export const getRouterState = createFeatureSelector<RouterRootState>('router');

export const getRouterUrl = createSelector(
	getRouterState,
	(routerInfo: RouterRootState) => getRouterURLHelper(routerInfo)
);

export const getQueryParams = createSelector(
	getRouterState,
	(routerInfo: RouterRootState) => getQueryParamsHelper(routerInfo)
);

export const getParams = createSelector(
	getRouterState,
	(routerInfo: RouterRootState) => getParamsHelper(routerInfo)
);

export const getParamsAndQueryParams = createSelector(
	getParams,
	getQueryParams,
	(params, queryParams) => ({ params, queryParams })
);
