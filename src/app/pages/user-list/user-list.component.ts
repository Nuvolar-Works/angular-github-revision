import { debounceTime, filter, map } from 'rxjs/operators';

import { API_CONSTANTS } from '@shared/constants';
import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { User } from '@shared/models';
import { UserFacadeService } from '../../core/store/entity/user/user-facade.service';

@Component({
	selector: 'user-list',
	templateUrl: './user-list.component.html',
	styleUrls: ['./user-list.component.scss'],
	standalone: false
})
export class UserListComponent {
	public minCharsNeeded: number = 3;
	public userList$: Observable<User[]>;
	public isUserListLoading$: Observable<boolean>;
	public isUserListLoaded$: Observable<boolean>;
	public isUserListLimitReached$: Observable<boolean>;
	public searchControl: FormControl = new FormControl('');
	private currentPage: number = 0;

	constructor(
		private userFacade: UserFacadeService,
		private router: Router
	) {
		this.userFacade.clearUserList();
		this.userList$ = this.userFacade.userList$;
		this.isUserListLoading$ = this.userFacade.isUserListLoading$;
		this.isUserListLoaded$ = this.userFacade.isUserListLoaded$;
		this.isUserListLimitReached$ = this.userFacade.isUserListLimitReached$;
		this.searchControl.valueChanges
			.pipe(
				map((val: string) => (typeof val === 'string' ? val : '')),
				filter((val: string) => val.length >= this.minCharsNeeded),
				debounceTime(800)
			)
			.subscribe((searchValue: string) => {
				this.currentPage = 1;
				this.userFacade.getUserList(searchValue);
			});
	}

	public onLoadMoreUsers(): void {
		this.currentPage++;
		this.userFacade.getMoreUsers(this.currentPage);
	}

	public onUserClick(userLogin: string): void {
		this.router.navigate([
			`/${API_CONSTANTS.URLS.USER_DETAILS}`,
			userLogin
		]);
	}
}
