import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { StaffSession, adminGuard, roleGuard, staffGuard, staffHomeFor } from './services/staff-session';

export const STAFF_ROUTES: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/staff-login').then((m) => m.StaffLogin),
    title: 'Staff sign in | Book Your Order',
  },
  {
    path: 'forgot-password',
    loadComponent: () => import('./pages/password/reset-password').then((m) => m.ResetPassword),
    title: 'Forgot password | Book Your Order',
  },
  {
    path: 'reset-password',
    loadComponent: () => import('./pages/password/reset-password').then((m) => m.ResetPassword),
    title: 'New password | Book Your Order',
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/staff-register').then((m) => m.StaffRegister),
    title: 'Create your hotel | Book Your Order',
  },
  {
    path: '',
    canActivate: [staffGuard],
    data: { preloadIn: '/staff' },
    loadComponent: () => import('./layout/staff-layout').then((m) => m.StaffLayout),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: () => staffHomeFor(inject(StaffSession).user()?.role),
      },
      {
        path: 'admin',
        canActivate: [adminGuard],
        data: { preloadIn: '/staff/admin' },
        loadChildren: () => import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES),
      },
      {
        path: 'counter',
        data: { preloadIn: '/staff' },
        // owner (mapped to 'admin') + counter staff
        canActivate: [roleGuard('admin', 'counter')],
        loadComponent: () => import('./pages/counter/counter').then((m) => m.Counter),
        title: 'Counter | Book Your Order',
      },
      {
        path: 'kitchen',
        data: { preloadIn: '/staff' },
        canActivate: [roleGuard('admin', 'counter', 'kitchen')],
        loadComponent: () => import('./pages/kitchen/kitchen').then((m) => m.Kitchen),
        title: 'Kitchen | Book Your Order',
      },
      {
        path: 'profile',
        data: { preloadIn: '/staff' },
        loadComponent: () => import('./pages/profile/staff-profile').then((m) => m.StaffProfile),
        title: 'My Profile | Book Your Order',
      },
      {
        path: 'support',
        data: { preloadIn: '/staff' },
        loadComponent: () => import('./pages/support/staff-support').then((m) => m.StaffSupport),
        title: 'Support | Book Your Order',
      },
      {
        path: 'guide',
        data: { preloadIn: '/staff' },
        loadComponent: () => import('../shared/pages/guide/guide').then((m) => m.GuidePage),
        title: 'Guide | Book Your Order',
      },
    ],
  },
];
