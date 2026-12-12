import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { StaffSession, adminGuard, staffGuard } from './services/staff-session';

export const STAFF_ROUTES: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/staff-login').then((m) => m.StaffLogin),
    title: 'Staff sign in | Book Your Order',
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/staff-register').then((m) => m.StaffRegister),
    title: 'Create your hotel | Book Your Order',
  },
  {
    path: '',
    canActivate: [staffGuard],
    loadComponent: () => import('./layout/staff-layout').then((m) => m.StaffLayout),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: () => (inject(StaffSession).user()?.role === 'admin' ? 'admin' : 'counter'),
      },
      {
        path: 'admin',
        canActivate: [adminGuard],
        loadChildren: () => import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES),
      },
      {
        path: 'counter',
        loadComponent: () => import('./pages/counter/counter').then((m) => m.Counter),
        title: 'Counter | Book Your Order',
      },
      {
        path: 'kitchen',
        loadComponent: () => import('./pages/kitchen/kitchen').then((m) => m.Kitchen),
        title: 'Kitchen | Book Your Order',
      },
    ],
  },
];
