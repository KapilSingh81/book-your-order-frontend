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
    loadComponent: () => import('./layout/staff-layout').then((m) => m.StaffLayout),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: () => {
          const role = inject(StaffSession).user()?.role;
          if (role === 'super_admin') return '/super-admin/dashboard';
          return role === 'admin' ? 'admin/dashboard' : 'counter';
        },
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
      {
        path: 'profile',
        loadComponent: () => import('./pages/profile/staff-profile').then((m) => m.StaffProfile),
        title: 'My Profile | Book Your Order',
      },
      {
        path: 'support',
        loadComponent: () => import('./pages/support/staff-support').then((m) => m.StaffSupport),
        title: 'Support | Book Your Order',
      },
      {
        path: 'guide',
        loadComponent: () => import('../shared/pages/guide/guide').then((m) => m.GuidePage),
        title: 'Guide | Book Your Order',
      },
    ],
  },
];
