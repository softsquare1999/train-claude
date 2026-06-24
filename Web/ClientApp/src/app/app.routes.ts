import { Routes } from '@angular/router';
import { authGuard } from './core/guard/auth.guard';
import { ShellComponent } from './shell/shell.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'demo' },

      { path: 'mt', loadChildren: () => import('./feature/mt/mt.routes').then(m => m.MT_ROUTES) },   // Master      (EREMT)
      { path: 'tr', loadChildren: () => import('./feature/tr/tr.routes').then(m => m.TR_ROUTES) },   // Transaction (ERETR)
      { path: 'rp', loadChildren: () => import('./feature/rp/rp.routes').then(m => m.RP_ROUTES) },   // Report      (ERERP)
      { path: 'dh', loadChildren: () => import('./feature/dh/dh.routes').then(m => m.DH_ROUTES) },   // Dashboard   (EREDH)
      { path: 'inf', loadChildren: () => import('./feature/inf/inf.routes').then(m => m.INF_ROUTES) }, // Interface  (EREINF)

      {
        path: 'demo',
        loadChildren: () =>
          import('./feature/demo/demo.routes').then((m) => m.DEMO_ROUTES),
      },
    ]
  },
  { path: '**', redirectTo: '' }
];
