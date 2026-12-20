import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./public/public.routes').then((m) => m.PUBLIC_ROUTES),
  },
  {
    path: 'hotel/:slug',
    loadComponent: () => import('./features/customer/pages/hotel-details/hotel-details').then((m) => m.HotelDetails),
    title: 'Hotel Details | Book Your Order',
  },
  {
    path: 'guide',
    loadComponent: () => import('./features/shared/pages/guide/guide').then((m) => m.GuidePage),
    title: 'Guide (EN / हिंदी) | Book Your Order',
  },
  {
    // Guest table ordering (QR scan). Lazy so the marketing site's first load stays small.
    path: 'h/:slug',
    loadChildren: () => import('./features/customer/customer.routes').then((m) => m.CUSTOMER_ROUTES),
  },
  {
    path: 'staff',
    loadChildren: () => import('./features/staff/staff.routes').then((m) => m.STAFF_ROUTES),
  },
  {
    path: 'super-admin',
    loadChildren: () => import('./features/super-admin/super-admin.routes').then((m) => m.SUPER_ADMIN_ROUTES),
  },
  {
    path: '**',
    loadComponent: () => import('./features/shared/pages/not-found/not-found').then((m) => m.NotFoundPage),
    title: 'Page not found | Book Your Order',
  },
];
