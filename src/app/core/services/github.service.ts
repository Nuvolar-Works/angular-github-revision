import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';

import { API_CONSTANTS } from '@shared/constants';
import { Injectable } from '@angular/core';
import { User } from '@shared/models';

@Injectable({ providedIn: 'root' })
export class GithubService {
  constructor(private http: HttpClient) { }

  searchUsers(query: string): Observable<User[]> {    
    return this.http
			.get(
				`${API_CONSTANTS.GITHUB_BASE_URL}${API_CONSTANTS.ENDPOINTS.SEARCH_USERS}?q=${query}`
			)
			.pipe(
				map((response: any ) =>
					response.items.map((item: User) => ({
            id: item.id,
            login: item.login,
            avatar_url: item.avatar_url
          }))
				),
				catchError((error: HttpErrorResponse) => throwError(error))
			);
   
  }

  getUserDetail(userLogin: string): Observable<any> {
    return this.http.get(`${API_CONSTANTS.GITHUB_BASE_URL}${API_CONSTANTS.ENDPOINTS.USERS}/${userLogin}`);
  }
  // TODO: Add methods for user details, followers, repos
}
