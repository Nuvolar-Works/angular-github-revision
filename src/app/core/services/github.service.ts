import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import {
	User,
	UserDetails,
	UserFollower,
	UserRepository
} from '@shared/models';

import { API_CONSTANTS } from '@shared/constants';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class GithubService {
	constructor(private http: HttpClient) {}

	searchUsers(
		query: string,
		page: number = 1
	): Observable<{ userList: User[]; totalResults: number }> {
		console.log('Searching users with query:', query, 'and page:', page);
		return this.http
			.get(
				`${API_CONSTANTS.GITHUB_BASE_URL}${API_CONSTANTS.ENDPOINTS.SEARCH_USERS}?q=${query}&page=${page.toString()}`
			)
			.pipe(
				map((response: any) => {
					const usersList: User[] = response.items.map(
						(item: User) => ({
							id: item.id,
							login: item.login,
							avatar_url: item.avatar_url
						})
					);

					return {
						userList: usersList,
						totalResults: response.total_count
					};
				}),
				catchError((error: HttpErrorResponse) => throwError(error))
			);
	}

	getUserDetails(userLogin: string): Observable<UserDetails> {
		return this.http.get(
			`${API_CONSTANTS.GITHUB_BASE_URL}${API_CONSTANTS.ENDPOINTS.USERS}/${userLogin}`
		) as Observable<UserDetails>;
	}

	getUserRepositories(
		userLogin: string
	): Observable<{ userRepos: UserRepository[] }> {
		return this.http
			.get(
				`${API_CONSTANTS.GITHUB_BASE_URL}${API_CONSTANTS.ENDPOINTS.USERS}/${userLogin}/${API_CONSTANTS.ENDPOINTS.REPOS}`
			)
			.pipe(
				map((response: any) => {
					const userRepos: UserRepository[] = response.map(
						(item: UserRepository, key: number) => ({
							id: key,
							name: item.name,
							description: item.description,
							html_url: item.html_url
						})
					);

					return { userRepos };
				}),
				catchError((error: HttpErrorResponse) => throwError(error))
			);
	}

	getUserFollowers(
		userLogin: string
	): Observable<{ userFollowers: UserFollower[] }> {
		return this.http
			.get(
				`${API_CONSTANTS.GITHUB_BASE_URL}${API_CONSTANTS.ENDPOINTS.USERS}/${userLogin}/${API_CONSTANTS.ENDPOINTS.FOLLOWERS}`
			)
			.pipe(
				map((response: any) => {
					const userFollowers: UserFollower[] = response.map(
						(item: UserFollower, key: number) => ({
							id: key,
							login: item.login,
							avatar_url: item.avatar_url
						})
					);

					return { userFollowers };
				}),
				catchError((error: HttpErrorResponse) => throwError(error))
			);
	}
}
