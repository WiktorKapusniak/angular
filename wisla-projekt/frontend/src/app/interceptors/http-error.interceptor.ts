// http-error.interceptor.ts
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';

interface ErrorResponse {
  message?: string;
}

// eslint-disable-next-line complexity
function resolveErrorMessage(error: HttpErrorResponse): string {
  if (error.error instanceof ErrorEvent) {
    return `Błąd: ${error.error.message}`;
  }

  const errorResponse = error.error as ErrorResponse;

  switch (error.status) {
    case 401:
      return 'Sesja wygasła. Zaloguj się ponownie.';
    case 403:
      return 'Brak uprawnień';
    case 404:
      return errorResponse.message || 'Nie znaleziono zasobu';
    case 409:
      return errorResponse.message || 'Konflikt danych';
    case 500:
      return 'Błąd serwera. Spróbuj później.';
    default:
      return errorResponse.message || `Błąd serwera: ${error.status}`;
  }
}

function handleSideEffects(error: HttpErrorResponse, router: Router): void {
  if (error.status === 401) {
    localStorage.removeItem('auth_token');
    router.navigate(['/auth/login']);
  }
}

export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const errorMessage = resolveErrorMessage(error);
      handleSideEffects(error, router);

      console.error('HTTP Error:', {
        status: error.status,
        message: errorMessage,
        url: error.url,
        timestamp: new Date().toISOString(),
      });

      return throwError(() => ({
        status: error.status,
        message: errorMessage,
        originalError: error,
      }));
    }),
  );
};
