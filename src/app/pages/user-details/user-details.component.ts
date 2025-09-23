import { ActivatedRoute, Router } from '@angular/router';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { UserDetails, UserFollower, UserRepository } from '@shared/models';

import { API_CONSTANTS } from '@shared/constants';
import { Observable } from 'rxjs';
import { UserDetailsFacadeService } from '@app/store';

@Component({
	selector: 'app-user-details',
	templateUrl: './user-details.component.html',
	styleUrls: ['./user-details.component.scss'],
	standalone: false
})
export class UserDetailsComponent implements OnInit, OnDestroy {
	userInfo$: Observable<UserDetails | null>;
	userRepos$: Observable<UserRepository[] | null>;
	userFollowers$: Observable<UserFollower[] | null>;
	isUserInfoLoading$: Observable<boolean>;
	isUserReposLoading$: Observable<boolean>;
	isUserFollowersLoading$: Observable<boolean>;

	constructor(
		private userDetailsFacade: UserDetailsFacadeService,
		private route: ActivatedRoute,
		private router: Router
	) {
		this.userInfo$ = this.userDetailsFacade.userInfo$;
		this.userRepos$ = this.userDetailsFacade.userRepos$;
		this.userFollowers$ = this.userDetailsFacade.userFollowers$;
		this.isUserInfoLoading$ = this.userDetailsFacade.isUserInfoLoading$;
		this.isUserReposLoading$ = this.userDetailsFacade.isUserReposLoading$;
		this.isUserFollowersLoading$ =
			this.userDetailsFacade.isUserFollowersLoading$;
	}

	ngOnInit(): void {
		const userLogin: string | null = this.route.snapshot.paramMap.get(
			API_CONSTANTS.URL_PARAMS.LOGIN
		);
		if (userLogin) {
			this.userDetailsFacade.getUserDetails(userLogin);
			this.userDetailsFacade.getUserRepos(userLogin);
			this.userDetailsFacade.getUserFollowers(userLogin);
		}
	}

	ngOnDestroy(): void {
		this.userDetailsFacade.clearUserInfo();
	}

	public onNavigateToUserSearch(): void {
		this.router.navigate(['/']);
	}
}
