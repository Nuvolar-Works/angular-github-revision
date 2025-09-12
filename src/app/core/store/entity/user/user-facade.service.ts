import * as fromUserSelector from './user.selectors';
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

	constructor(private store: Store<AppState>) {
		this.userList$ = this.store.pipe(
			select(fromUserSelector.getAllUsers)
		);

	}

	getUserList(searchValue: string): void {
		this.store.dispatch(userActions.searchUser({searchValue}));
	}
}
