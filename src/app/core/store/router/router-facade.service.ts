import * as fromRouterSelector from './router.selector';

import { Store, select } from '@ngrx/store';

import { AppState } from '@app/store';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Params } from '@angular/router';

@Injectable({
	providedIn: 'root'
})
export class RouterFacadeService {
	getRouterUrl$: Observable<string>;
	getQueryParams$: Observable<Params | null>;
	getParamsAndQueryParams$: Observable<{
		params: Params | null;
		queryParams: Params | null;
	}>;


	constructor(private store: Store<AppState>) {
		this.getRouterUrl$ = this.store.pipe(
			select(fromRouterSelector.getRouterUrl)
		);

		this.getQueryParams$ = this.store.pipe(
			select(fromRouterSelector.getQueryParams)
		);

		this.getParamsAndQueryParams$ = this.store.pipe(
			select(fromRouterSelector.getParamsAndQueryParams)
		);

	}
}
