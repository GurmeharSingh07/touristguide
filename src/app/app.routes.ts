import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'ladakh',
    loadComponent: () => import('./ladakh/ladakh.page').then((m) => m.LadakhPage),
  },
  {
    path: 'andaman',
    loadComponent: () => import('./andaman/andaman.page').then((m) => m.AndamanPage),
  },
  {
    path: 'sikkim',
    loadComponent: () => import('./sikkim/sikkim.page').then((m) => m.SikkimPage),
  },
  {
    path: 'kashmir',
    loadComponent: () => import('./kashmir/kashmir.page').then((m) => m.KashmirPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
