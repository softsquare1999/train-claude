import { Routes } from '@angular/router';

export const MT_ROUTES: Routes = [
  {
    path: 'eremt09',
    loadComponent: () => import('./eremt09/list/eremt09.component').then(m => m.Eremt09Component)
  },
  {
    path: 'eremt09/detail',
    loadComponent: () => import('./eremt09/detail/eremt09-detail.component').then(m => m.Eremt09DetailComponent)
  }
];
