import * as fromUserSelectors from './user-details.selectors';
import * as userActions from './user-details.actions';

import { Store, select } from '@ngrx/store';
import { User, UserDetails } from '@shared/models';

import { AppState } from '@app/store';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
	providedIn: 'root'
})
export class UserDetailsFacadeService {
	
	userInfo$: Observable<UserDetails | null>;
	isUserInfoLoading$: Observable<boolean>;

	constructor(private store: Store<AppState>) {
		this.userInfo$ = this.store.pipe(
			select(fromUserSelectors.getUserInfo)
		);
		this.isUserInfoLoading$ = this.store.pipe(
			select(fromUserSelectors.getDetailsLoadingState)
		);
	}

	getUserDetails(userLogin: string): void {
		this.store.dispatch(userActions.loadUserDetails({userLogin}));
	}
}
