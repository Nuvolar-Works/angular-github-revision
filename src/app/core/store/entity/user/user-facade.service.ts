import * as fromUserSelectors from './user.selectors';
import * as userActions from './user.actions';

import { Store, select } from '@ngrx/store';

import { AppState } from '@app/store';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '@shared/models';

@Injectable({
	providedIn: 'root'
})
export class UserFacadeService {
	userList$: Observable<User[]>;
	isUserListLoading$: Observable<boolean>;
	isUserListLoaded$: Observable<boolean>;
	isUserListLimitReached$: Observable<boolean>;

	constructor(private store: Store<AppState>) {
		this.userList$ = this.store.pipe(select(fromUserSelectors.getAllUsers));
		this.isUserListLoading$ = this.store.pipe(
			select(fromUserSelectors.getLoadingState)
		);
		this.isUserListLoaded$ = this.store.pipe(
			select(fromUserSelectors.getLoadedState)
		);
		this.isUserListLimitReached$ = this.store.pipe(
			select(fromUserSelectors.getPageLimitState)
		);
	}

	getUserList(searchValue: string): void {
		this.store.dispatch(userActions.searchUser({ searchValue }));
	}

	getMoreUsers(pageNum: number): void {
		this.store.dispatch(userActions.loadMoreUsers({ pageNum }));
	}

	clearUserList(): void {
		this.store.dispatch(userActions.clearUserList());
	}
}
