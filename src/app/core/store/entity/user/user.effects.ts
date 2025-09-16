/* eslint-disable @typescript-eslint/member-ordering */

import * as userActions from './user.actions';
import * as userSelectors from './user.selectors';

import { Actions, createEffect, ofType } from '@ngrx/effects';
import {
	catchError,
	map,
	mergeMap,
	switchMap,
	withLatestFrom
} from 'rxjs/operators';

import { AppState } from '../../store';
import { GithubService } from 'src/app/core/services/github.service';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { User } from '@shared/models';
import { of } from 'rxjs';

@Injectable()
export class UserEffects {
	constructor(
		private action$: Actions,
		private store: Store<AppState>,
		private router: Router,
		private githubService: GithubService
	) {}

	searchUsers$ = createEffect(() =>
		this.action$.pipe(
			ofType(userActions.searchUser),
			switchMap((action) =>
				this.githubService.searchUsers(action.searchValue).pipe(
					map(
						(response: {
							userList: User[];
							totalResults: number;
						}) => {
							return {
								type: userActions.SEARCH_USER_SUCCESS,
								userList: response.userList,
								totalResults: response.totalResults
							};
						}
					),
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

	loadMoreUsers$ = createEffect(() =>
		this.action$.pipe(
			ofType(userActions.loadMoreUsers),
			withLatestFrom(
				this.store.select(userSelectors.getCurrentSearchValue)
			),
			mergeMap(([action, searchValue]) =>
				this.githubService
					.searchUsers(searchValue, action.pageNum)
					.pipe(
						map(
							(response: {
								userList: User[];
								totalResults: number;
							}) => {
								return {
									type: userActions.LOAD_MORE_USERS_SUCCESS,
									userList: response.userList
								};
							}
						),
						catchError((error) => {
							return of({
								type: userActions.LOAD_MORE_USERS_FAILURE,
								payload: error
							});
						})
					)
			)
		)
	);
}
