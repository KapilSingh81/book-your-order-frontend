import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', loadComponent: () => import('./dashboard/owner-dashboard').then((m) => m.OwnerDashboard), title: 'Dashboard | Book Your Order' },
  { path: 'reports', loadComponent: () => import('./reports/day-report').then((m) => m.DayReportPage), title: 'Day report | Book Your Order' },
  { path: 'menu', loadComponent: () => import('./menu-admin/menu-admin').then((m) => m.MenuAdmin), title: 'Menu manager | Book Your Order' },
  { path: 'tables', loadComponent: () => import('./tables-admin/tables-admin').then((m) => m.TablesAdmin), title: 'Tables and QR | Book Your Order' },
  { path: 'staff', loadComponent: () => import('./staff-admin/staff-admin').then((m) => m.StaffAdmin), title: 'Staff | Book Your Order' },
  { path: 'coupons', loadComponent: () => import('./coupons/coupons-admin').then((m) => m.CouponsAdmin), title: 'Discounts and coupons | Book Your Order' },
  { path: 'hotel', loadComponent: () => import('./hotel-admin/hotel-admin').then((m) => m.HotelAdmin), title: 'Dynamic Studio | Book Your Order' },
  { path: 'plan', loadComponent: () => import('./plan/plan-upgrade').then((m) => m.PlanUpgrade), title: 'Plans & Billing | Book Your Order' },
  { path: 'complaints', loadComponent: () => import('./complaints/complaints-admin').then((m) => m.ComplaintsAdmin), title: 'Complaints | Book Your Order' },
];
