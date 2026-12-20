import { Routes } from '@angular/router';
import { PublicLayoutComponent } from './layout/public-layout.component';

export const PUBLIC_ROUTES: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./pages/home/home.component').then((m) => m.PublicLandingHomeComponent),
        title: 'Book Your Order | QR Ordering & Restaurant Management Software',
      },
      {
        path: 'features',
        data: { preload: true },
        loadComponent: () => import('./pages/features/features.component').then((m) => m.PublicFeaturesComponent),
        title: 'Features | Book Your Order',
      },
      {
        path: 'pricing',
        data: { preload: true },
        loadComponent: () => import('./pages/pricing/pricing.component').then((m) => m.PublicPricingComponent),
        title: 'Pricing | Book Your Order',
      },
      {
        path: 'demo',
        data: { preload: true },
        loadComponent: () => import('./pages/demo/demo.component').then((m) => m.PublicDemoComponent),
        title: 'Book a Demo | Book Your Order',
      },
      {
        path: 'contact',
        data: { preload: true },
        loadComponent: () => import('./pages/contact/contact.component').then((m) => m.PublicContactComponent),
        title: 'Contact | Book Your Order',
      },
      {
        path: 'restaurants',
        data: { preload: true },
        loadComponent: () => import('./pages/restaurants/restaurants.component').then((m) => m.PublicRestaurantsComponent),
        title: 'Partner Restaurants | Book Your Order',
      },
      {
        path: 'privacy',
        data: { preload: true },
        loadComponent: () => import('./pages/privacy/privacy.component').then((m) => m.PublicPrivacyComponent),
        title: 'Privacy Policy | Book Your Order',
      },
      {
        path: 'terms',
        data: { preload: true },
        loadComponent: () => import('./pages/terms/terms.component').then((m) => m.PublicTermsComponent),
        title: 'Terms of Service | Book Your Order',
      },
    ],
  },
];
