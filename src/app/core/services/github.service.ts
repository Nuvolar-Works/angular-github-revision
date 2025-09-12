import { Observable, of } from 'rxjs';

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '@shared/models';

@Injectable({ providedIn: 'root' })
export class GithubService {
  constructor(private http: HttpClient) { }

  searchUsers(query: string): Observable<User[]> {
    // BUG: This endpoint or logic is intentionally broken
    //return this.http.get(`https://api.github.com/usersz?q=${query}`);
    return of([]);
  }

  // TODO: Add methods for user details, followers, repos
}
