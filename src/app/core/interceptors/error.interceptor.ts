import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

import { Injectable } from '@angular/core';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        // You can add custom error handling logic here
        console.error('HTTP Error:', error);

        // Optionally, show a user-friendly message or handle specific status codes
        // Example:
        // if (error.status === 401) { ... }

        return throwError(() => error);
      })
    );
  }
}
