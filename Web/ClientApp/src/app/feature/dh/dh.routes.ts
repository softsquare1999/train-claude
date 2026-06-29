import { Routes } from '@angular/router';

/**
 * Dashboard (EREDH01) — route slug = lowercase program code
 * e.g. EREDH01 Dashboard service status -> path: 'eredh01'
 */
export const DH_ROUTES: Routes = [
  {
    path: 'eredh01',
    loadComponent: () =>
      import('./pages/dashboard/eredh01-dashboard.component').then((m) => m.Eredh01DashboardComponent),
  },
];
