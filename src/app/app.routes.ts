import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'FreshCo Dairy | Freshness worth trusting',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'products',
    title: 'Products | FreshCo Dairy',
    loadComponent: () => import('./pages/products/products').then((m) => m.Products),
  },
  {
    path: 'about',
    title: 'About us | FreshCo Dairy',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
  },
  {
    path: 'trade',
    title: 'Trade orders | FreshCo Dairy',
    loadComponent: () => import('./pages/trade/trade').then((m) => m.Trade),
  },
  {
    path: '**',
    title: 'Page not found | FreshCo Dairy',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];
