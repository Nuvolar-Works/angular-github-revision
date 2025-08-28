import { Component } from '@angular/core';
import { GithubService } from '../../services/github.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html'
})
export class SearchComponent {
  user_list: any[] = [];
  loading = false;
  query = '';

  constructor(private github: GithubService) { }

  search() {
    this.loading = true;
    // BUG: This call is broken (wrong endpoint or missing RxJS)
    this.github.searchUsers(this.query).subscribe({
      next: (res: any) => {
        this.user_list = res.items;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}
