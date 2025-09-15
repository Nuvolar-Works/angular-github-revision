import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';

import { API_CONSTANTS } from '@shared/constants';
import { Injectable } from '@angular/core';
import { User } from '@shared/models';

@Injectable({ providedIn: 'root' })
export class GithubService {
  constructor(private http: HttpClient) { }

  searchUsers(query: string, page: number = 1): Observable<{userList: User[], totalResults: number}> {   
    console.log('Searching users with query:', query, 'and page:', page); 
    return this.http
			.get(
				`${API_CONSTANTS.GITHUB_BASE_URL}${API_CONSTANTS.ENDPOINTS.SEARCH_USERS}?q=${query}&page=${page.toString()}`
			)
			.pipe(
				map((response: any ) => {
					const usersList: User[] = response.items.map((item: User) => ({
            id: item.id,
            login: item.login,
            avatar_url: item.avatar_url
          }));
  
          return { userList: usersList, totalResults: response.total_count };
  }),
				catchError((error: HttpErrorResponse) => throwError(error))
			);
   
  }

  getUserDetails(userLogin: string): Observable<any> {
    return this.http.get(`${API_CONSTANTS.GITHUB_BASE_URL}${API_CONSTANTS.ENDPOINTS.USERS}/${userLogin}`);
  }

  //  getUserRepositories(username: string): Observable<Array<UserRepositories>> {
  //   return this.http.get<Array<UserRepositories>>(`${gitHubUserDetailEndpoint}/${username}/repos`, this.options);
  // }

  // getUserFollowers(username: string): Observable<Array<UserFollower>> {
  //   return this.http.get<Array<UserFollower>>(`${gitHubUserDetailEndpoint}/${username}/followers`, this.options)
  // }
  // TODO: Add methods for user details, followers, repos
}
