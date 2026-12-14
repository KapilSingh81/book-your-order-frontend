import { Routes } from '@angular/router';
import { superAdminGuard } from '../staff/services/staff-session';

export const SUPER_ADMIN_ROUTES: Routes = [
  { path: 'login', redirectTo: '/staff/login', pathMatch: 'full' },
  {
    path: '',
    canActivate: [superAdminGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./super-admin-dashboard').then((m) => m.SuperAdminDashboard),
        title: 'Super Admin | Book Your Order',
      },
    ],
  },
];
