import { Component } from '@angular/core';
import { GithubService } from '../../services/github.service';

@Component({
    selector: 'app-search',
    templateUrl: './search.component.html',
    standalone: false
})
export class SearchComponent {
  userList: any[] = [];
  isUserLoading: boolean = false;
  querySearchValue: string = '';

  constructor(private github: GithubService) { }

  search() {
    this.isUserLoading = true;
    // BUG: This call is broken (wrong endpoint or missing RxJS)
    this.github.searchUsers(this.querySearchValue).subscribe({
      next: (res: any) => {
        this.userList = res.items;
        this.isUserLoading = false;
      },
      error: () => {
        this.isUserLoading = false;
      }
    });
  }
}
