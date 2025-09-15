/* eslint-disable @typescript-eslint/member-ordering */

import * as userActions from './user-details.actions';

import { Actions, createEffect, ofType } from '@ngrx/effects';
import { UserDetails, UserFollower, UserRepository } from '@shared/models';
import { catchError, map, switchMap } from 'rxjs/operators';

import { AppState } from '../../store';
import { GithubService } from 'src/app/core/services/github.service';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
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
					map((userDetails: UserDetails) => {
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

	loadUserRepositories$ = createEffect(() =>
		this.action$.pipe(
			ofType(userActions.loadUserRepositories),
			switchMap((action) =>
				this.githubService.getUserRepositories(action.userLogin).pipe(
					map((response: {userRepos: UserRepository[]}) => {
						return {
							type: userActions.LOAD_USER_REPOS_SUCCESS,
							userRepos: response.userRepos
						};
					}),
					catchError((error) => {						
						return of({
							type: userActions.LOAD_USER_REPOS_FAILURE,
							payload: error
						});
					})
				)
			)
		)
	);

	loadUserFollowers$ = createEffect(() =>
		this.action$.pipe(
			ofType(userActions.loadUserFollowers),
			switchMap((action) =>
				this.githubService.getUserFollowers(action.userLogin).pipe(
					map((response: {userFollowers: UserFollower[]}) => {
						return {
							type: userActions.LOAD_USER_FOLLOWERS_SUCCESS,
							userFollowers: response.userFollowers
						};
					}),
					catchError((error) => {						
						return of({
							type: userActions.LOAD_USER_FOLLOWERS_FAILURE,
							payload: error
						});
					})
				)
			)
		)
	);
}
