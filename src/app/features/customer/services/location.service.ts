import { Injectable } from '@angular/core';

export interface Geo {
  lat: number;
  lng: number;
  acc: number; // accuracy in metres
}

/**
 * Phone ki location (sirf tab jab hotel ne "location check" ON kiya ho aur customer order bhej raha ho).
 * Permission na mile / timeout ho to null aata hai; server hotel ki setting ke hisaab se decide karta hai.
 */
@Injectable({ providedIn: 'root' })
export class LocationService {
  /** Browser location hi nahi de sakta (purana browser / http) */
  readonly supported = typeof navigator !== 'undefined' && 'geolocation' in navigator;

  current(timeoutMs = 8000): Promise<Geo | null> {
    if (!this.supported) return Promise.resolve(null);
    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude, acc: Math.round(p.coords.accuracy) }),
        () => resolve(null),
        { enableHighAccuracy: true, timeout: timeoutMs, maximumAge: 20_000 },
      );
    });
  }
}
