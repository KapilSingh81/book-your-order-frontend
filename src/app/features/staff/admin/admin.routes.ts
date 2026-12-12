import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  { path: '', redirectTo: 'menu', pathMatch: 'full' },
  { path: 'menu', loadComponent: () => import('./menu-admin/menu-admin').then((m) => m.MenuAdmin), title: 'Menu manager | Book Your Order' },
  { path: 'tables', loadComponent: () => import('./tables-admin/tables-admin').then((m) => m.TablesAdmin), title: 'Tables and QR | Book Your Order' },
  { path: 'staff', loadComponent: () => import('./staff-admin/staff-admin').then((m) => m.StaffAdmin), title: 'Staff | Book Your Order' },
  { path: 'hotel', loadComponent: () => import('./hotel-admin/hotel-admin').then((m) => m.HotelAdmin), title: 'Hotel settings | Book Your Order' },
];
