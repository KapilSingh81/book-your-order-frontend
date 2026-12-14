import { Routes } from '@angular/router';
import { MainLayout } from './features/shared/layout/main-layout/main-layout';
import { Home } from './features/customer/pages/home/home';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/customer/pages/public-home/public-home').then((m) => m.PublicHome),
    title: 'Book Your Order | Discover Restaurants',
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
    path: 'h/:slug',
    component: MainLayout,
    children: [
      { path: '', component: Home, title: 'Book Your Order' },
      {
        path: 'menu',
        loadComponent: () => import('./features/customer/pages/menu/menu').then((m) => m.Menu),
        title: 'Menu',
      },
      {
        path: 'orders',
        loadComponent: () => import('./features/customer/pages/orders/orders').then((m) => m.Orders),
        title: 'My orders',
      },
      {
        path: 'bill',
        loadComponent: () => import('./features/customer/pages/bill/bill').then((m) => m.Bill),
        title: 'Bill',
      },
      {
        path: 'support',
        loadComponent: () => import('./features/customer/pages/support/customer-support').then((m) => m.CustomerSupport),
        title: 'Support & Feedback',
      },
    ],
  },
  {
    path: 'staff',
    loadChildren: () => import('./features/staff/staff.routes').then((m) => m.STAFF_ROUTES),
  },
  {
    path: 'super-admin',
    loadChildren: () => import('./features/super-admin/super-admin.routes').then((m) => m.SUPER_ADMIN_ROUTES),
  },
  { path: '**', redirectTo: '' },
];
