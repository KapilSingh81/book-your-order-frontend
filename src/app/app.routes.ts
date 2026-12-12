import { Routes } from '@angular/router';
import { MainLayout } from './features/shared/layout/main-layout/main-layout';
import { Home } from './features/customer/pages/home/home';
import { inject } from '@angular/core';
import { MenuService } from './features/customer/services/menu.service';

/** Pichla hotel yaad ho to uska menu, warna staff login. Guests hamesha QR se aate hain (/h/<hotel>?t=..&k=..) */
const toHotel = () => {
  const base = inject(MenuService).base();
  return base === '/' ? 'staff/login' : base.slice(1);
};

/**
 * Customer flow. The QR code on each table opens /h/<hotel>?t=<table number>.
 * Staff screens (counter and kitchen) live under /staff and share the same order data.
 */
export const routes: Routes = [
  { path: '', redirectTo: toHotel, pathMatch: 'full' },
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
    ],
  },
  {
    path: 'staff',
    loadChildren: () => import('./features/staff/staff.routes').then((m) => m.STAFF_ROUTES),
  },
  { path: '**', redirectTo: toHotel },
];
