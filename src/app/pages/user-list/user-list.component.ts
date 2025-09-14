import { Component } from '@angular/core';

@Component({
    selector: 'user-list',
    templateUrl: './user-list.component.html',
    standalone: false
})
export class UserListComponent {
  userList: any[] = [];
  isUserLoading: boolean = false;
  querySearchValue: string = '';

  constructor() { }

  onSearch() {
    this.isUserLoading = true;
    // BUG: This call is broken (wrong endpoint or missing RxJS)
    // this.github.searchUsers(this.querySearchValue).subscribe({
    //   next: (res: any) => {
    //     this.userList = res.items;
    //     this.isUserLoading = false;
    //   },
    //   error: () => {
    //     this.isUserLoading = false;
    //   }
    // });
  }
}
