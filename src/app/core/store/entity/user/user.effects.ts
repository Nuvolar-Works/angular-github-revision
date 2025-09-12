/* eslint-disable @typescript-eslint/member-ordering */

import * as userActions from './user.actions';

import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';

import { GithubService } from 'src/app/core/services/github.service';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '@shared/models';
import { of } from 'rxjs';

@Injectable()
export class UserEffects {
	constructor(
		private action$: Actions,
		private router: Router,
		private githubService: GithubService,

	) {}

	searchUsers$ = createEffect(() =>
		this.action$.pipe(
			ofType(userActions.searchUser),
			switchMap((action) =>
				this.githubService.searchUsers(action.searchValue).pipe(
					map((response: User[]) => {
						

						return {
							type: userActions.SEARCH_USER_SUCCESS,
							userList: response
						};
					}),
					catchError((error) => {						
						return of({
							type: userActions.SEARCH_USER_FAILURE,
							payload: error
						});
					})
				)
			)
		)
	);
}
