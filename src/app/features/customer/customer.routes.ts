import { Routes } from '@angular/router';
import { MainLayout } from '../shared/layout/main-layout/main-layout';
import { Home } from './pages/home/home';

/** Guest table-ordering area: /h/:slug/... (lazy loaded from app.routes) */
export const CUSTOMER_ROUTES: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', component: Home, title: 'Book Your Order' },
      {
        path: 'menu',
        loadComponent: () => import('./pages/menu/menu').then((m) => m.Menu),
        title: 'Menu',
        data: { preloadIn: '/h/' },
      },
      {
        path: 'orders',
        loadComponent: () => import('./pages/orders/orders').then((m) => m.Orders),
        title: 'My orders',
        data: { preloadIn: '/h/' },
      },
      {
        path: 'bill',
        loadComponent: () => import('./pages/bill/bill').then((m) => m.Bill),
        title: 'Bill',
        data: { preloadIn: '/h/' },
      },
      {
        path: 'history',
        loadComponent: () => import('./pages/history/history').then((m) => m.History),
        title: 'Past bills',
      },
      {
        path: 'support',
        loadComponent: () => import('./pages/support/customer-support').then((m) => m.CustomerSupport),
        title: 'Support & Feedback',
        data: { preloadIn: '/h/' },
      },
    ],
  },
];
