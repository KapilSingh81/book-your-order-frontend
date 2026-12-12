import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, firstValueFrom } from 'rxjs';
import { enviornment } from '../../../../../enviornment/enviornment';

/** Backend ka standard response: { success, message, data } */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

/** Server ka message seedha user ko dikhane layak hota hai */
export class ApiError extends Error {
  constructor(message: string, public status = 0) {
    super(message);
  }
}

const toApiError = (e: unknown): ApiError => {
  if (e instanceof HttpErrorResponse) {
    if (e.status === 0) return new ApiError('Cannot reach the server. Check your internet connection and try again.', 0);
    const msg = (e.error && typeof e.error === 'object' && 'message' in e.error ? String(e.error.message) : '') || 'Something went wrong. Please try again.';
    return new ApiError(msg, e.status);
  }
  return new ApiError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
};

/**
 * Saari API calls yahin se. Har method data (response.data) return karta hai,
 * fail hone par ApiError throw karta hai jiska message user ko dikha sakte hain.
 */
@Injectable({ providedIn: 'root' })
export class HttpService {
  private readonly http = inject(HttpClient);
  readonly baseUrl = enviornment.baseUrl;

  /** '/uploads/x.jpg' -> 'http://localhost:8000/uploads/x.jpg' */
  fileUrl(path: string | null | undefined): string {
    if (!path) return '';
    if (/^(https?:|data:|blob:)/.test(path)) return path;
    return `${enviornment.fileUrl.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
  }

  private async run<T>(obs: Observable<ApiResponse<T>>): Promise<T> {
    try {
      return (await firstValueFrom(obs)).data;
    } catch (e) {
      throw toApiError(e);
    }
  }

  private url(path: string): string {
    return `${this.baseUrl}${path}`;
  }

  get<T = any>(path: string, params: Record<string, string | number | boolean | undefined | null> = {}): Promise<T> {
    let p = new HttpParams();
    for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null && v !== '') p = p.set(k, String(v));
    return this.run(this.http.get<ApiResponse<T>>(this.url(path), { params: p }));
  }

  /** payload JSON object ya FormData (image upload) */
  post<T = any>(path: string, payload: unknown = {}): Promise<T> {
    return this.run(this.http.post<ApiResponse<T>>(this.url(path), payload));
  }

  put<T = any>(path: string, payload: unknown = {}): Promise<T> {
    return this.run(this.http.put<ApiResponse<T>>(this.url(path), payload));
  }

  patch<T = any>(path: string, payload: unknown = {}): Promise<T> {
    return this.run(this.http.patch<ApiResponse<T>>(this.url(path), payload));
  }

  delete<T = any>(path: string): Promise<T> {
    return this.run(this.http.delete<ApiResponse<T>>(this.url(path)));
  }
}
