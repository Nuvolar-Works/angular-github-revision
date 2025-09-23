import * as fromUserSelectors from './user-details.selectors';
import * as userActions from './user-details.actions';

import { Store, select } from '@ngrx/store';
import {
	User,
	UserDetails,
	UserFollower,
	UserRepository
} from '@shared/models';

import { AppState } from '@app/store';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
	providedIn: 'root'
})
export class UserDetailsFacadeService {
	userInfo$: Observable<UserDetails | null>;
	userRepos$: Observable<UserRepository[] | null>;
	userFollowers$: Observable<UserFollower[] | null>;
	isUserInfoLoading$: Observable<boolean>;
	isUserReposLoading$: Observable<boolean>;
	isUserFollowersLoading$: Observable<boolean>;

	constructor(private store: Store<AppState>) {
		this.userInfo$ = this.store.pipe(select(fromUserSelectors.getUserInfo));
		this.userRepos$ = this.store.pipe(
			select(fromUserSelectors.getUserRepos)
		);
		this.userFollowers$ = this.store.pipe(
			select(fromUserSelectors.getUserFollowers)
		);
		this.isUserInfoLoading$ = this.store.pipe(
			select(fromUserSelectors.getDetailsLoadingState)
		);
		this.isUserReposLoading$ = this.store.pipe(
			select(fromUserSelectors.getReposLoadingState)
		);
		this.isUserFollowersLoading$ = this.store.pipe(
			select(fromUserSelectors.getFollowersLoadingState)
		);
	}

	getUserDetails(userLogin: string): void {
		this.store.dispatch(userActions.loadUserDetails({ userLogin }));
	}

	getUserRepos(userLogin: string): void {
		this.store.dispatch(userActions.loadUserRepositories({ userLogin }));
	}

	getUserFollowers(userLogin: string): void {
		this.store.dispatch(userActions.loadUserFollowers({ userLogin }));
	}
	clearUserInfo(): void {
		this.store.dispatch(userActions.clearUserInfo());
	}
}
