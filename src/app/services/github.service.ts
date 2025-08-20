import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class GithubService {
  constructor(private http: HttpClient) { }

  searchUsers(query: string) {
    // BUG: This endpoint or logic is intentionally broken
    return this.http.get(`https://api.github.com/usersz?q=${query}`);
  }

  // TODO: Add methods for user details, followers, repos
}
