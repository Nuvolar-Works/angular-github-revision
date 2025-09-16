import {
	HttpErrorResponse,
	HttpEvent,
	HttpHandler,
	HttpInterceptor,
	HttpRequest
} from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
	constructor(private messageService: MessageService) {}
	intercept(
		req: HttpRequest<any>,
		next: HttpHandler
	): Observable<HttpEvent<any>> {
		return next.handle(req).pipe(
			catchError((error: HttpErrorResponse) => {
				console.error('HTTP Error:', error);
				this.messageService.add({
					severity: 'error',
					summary: 'Error',
					sticky: true,
					detail: error.message || 'An unknown error occurred'
				});

				return throwError(() => error);
			})
		);
	}
}
