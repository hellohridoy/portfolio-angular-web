import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ApiResponseNotifierService } from '../services/api-response-notifier.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

  constructor(private notifier: ApiResponseNotifierService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('HTTP Error Interceptor:', {
          url: req.url,
          method: req.method,
          status: error.status,
          message: error.message,
          error: error.error
        });

        // Handle different error scenarios
        if (this.shouldNotifyUser(error.status)) {
          const errorMessage = this.extractErrorMessage(error);
          this.notifier.notifyError(errorMessage);
        }

        return throwError(() => error);
      })
    );
  }

  private shouldNotifyUser(status: number): boolean {
    // Notify for client/server errors, but skip auth-related errors
    // Status 0 = network error
    return (status === 0 || status >= 400) && status !== 401 && status !== 403;
  }

  private extractErrorMessage(error: HttpErrorResponse): string {
    // Network/connection error
    if (error.status === 0) {
      return 'Unable to connect to the server. Please check your internet connection.';
    }

    // Try to extract message from various response formats
    if (error.error) {
      // API returned error object with message
      if (typeof error.error === 'string') {
        return error.error;
      }
      if (error.error.message) {
        return error.error.message;
      }
      if (error.error.error) {
        return error.error.error;
      }
    }

    // Fallback to status text or generic message
    return error.statusText || 'Something went wrong. Please try again.';
  }
}
