import { debounceTime, filter, map } from 'rxjs/operators';

import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { User } from '@shared/models';
import { UserFacadeService } from '../../core/store/entity/user/user-facade.service';

@Component({
    selector: 'user-list',
    templateUrl: './user-list.component.html',
    styleUrls: ['./user-list.component.scss'],
    standalone: false
})
export class UserListComponent {
  userList$: Observable<User[]>;
  isUserListLoading$: Observable<boolean>;
  searchControl = new FormControl('');

  constructor(private userFacade: UserFacadeService) {
    this.userList$ = this.userFacade.userList$;
    this.isUserListLoading$ = this.userFacade.isUserListLoading$;
    this.searchControl.valueChanges.pipe(
      map(val => typeof val === 'string' ? val : ''),
      filter(val => val.length > 2),
      debounceTime(800)
    ).subscribe((searchValue: string) => {
      this.userFacade.getUserList(searchValue);
    });
  }
}
