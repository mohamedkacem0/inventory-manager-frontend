import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');

  if (token) {
    const cloned = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
    const router = inject(Router);
    return next(cloned).pipe(
      catchError((err: HttpErrorResponse) => {
        // the API answers 401/403 when the token is expired or invalid
        const isAuthCall = req.url.includes('/auth/');
        if (!isAuthCall && (err.status === 401 || err.status === 403)) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          router.navigate(['/login']);
        }
        return throwError(() => err);
      })
    );
  }

  return next(req);
};