/* eslint-disable @typescript-eslint/member-ordering */

import * as userActions from './user-details.actions';

import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';

import { AppState } from '../../store';
import { GithubService } from 'src/app/core/services/github.service';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { UserDetails } from '@shared/models';
import { of } from 'rxjs';

@Injectable()
export class UserDetailsEffects {
	constructor(
		private action$: Actions,
		private store: Store<AppState>,
		private router: Router,
		private githubService: GithubService,

	) {}

	loadUserDetails$ = createEffect(() =>
		this.action$.pipe(
			ofType(userActions.loadUserDetails),
			switchMap((action) =>
				this.githubService.getUserDetails(action.userLogin).pipe(
					map((userDetails: UserDetails[]) => {
						

						return {
							type: userActions.LOAD_USER_DETAILS_SUCCESS,
							userDetails
						};
					}),
					catchError((error) => {						
						return of({
							type: userActions.LOAD_USER_DETAILS_FAILURE,
							payload: error
						});
					})
				)
			)
		)
	);
}
