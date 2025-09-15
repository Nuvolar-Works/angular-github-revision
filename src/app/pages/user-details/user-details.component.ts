import { Component, OnInit } from '@angular/core';

import { API_CONSTANTS } from '@shared/constants';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { UserDetails } from '@shared/models';
import { UserDetailsFacadeService } from '@app/store';

@Component({
    selector: 'app-user-details',
    templateUrl: './user-details.component.html',
    standalone: false
})
export class UserDetailsComponent implements OnInit {
  userInfo$: Observable<UserDetails | null>;
  isUserInfoLoading$: Observable<boolean>;

  constructor(private userDetailsFacade: UserDetailsFacadeService, private route: ActivatedRoute) {
    this.userInfo$ = this.userDetailsFacade.userInfo$;
    this.isUserInfoLoading$ = this.userDetailsFacade.isUserInfoLoading$;
  }

  ngOnInit(): void {
    const userLogin: string | null = this.route.snapshot.paramMap.get(API_CONSTANTS.URL_PARAMS.LOGIN);  
    if (userLogin) {
      this.userDetailsFacade.getUserDetails(userLogin);
    }
  }
}
