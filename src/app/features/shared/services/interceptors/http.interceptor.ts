import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { enviornment } from '../../../../../enviornment/enviornment';

export const TOKEN_KEY = 'byo-token';
export const USER_KEY = 'byo-user';

let redirecting = false;

/**
 * Staff ke har API call me JWT lagata hai. Token expire ya galat ho (401) to session saaf karke login page par bhejta hai.
 * Customer (public) calls me token nahi lagta.
 */
export const HttpInterceptorService: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const isApi = req.url.startsWith(enviornment.baseUrl);
  const isPublic = req.url.startsWith(`${enviornment.baseUrl}public/`);
  const isLogin = /\/auth\/(login|register-hotel)$/.test(req.url);

  let token: string | null = null;
  try { token = localStorage.getItem(TOKEN_KEY); } catch { /* storage blocked */ }

  if (isApi && !isPublic && token) {
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && isApi && !isPublic && !isLogin && token && !redirecting) {
        redirecting = true;
        try { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(USER_KEY); } catch { /* ignore */ }
        router.navigate(['/staff/login']).finally(() => { redirecting = false; });
      }
      return throwError(() => error);
    }),
  );
};
