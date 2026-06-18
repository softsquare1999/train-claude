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
      {
        path: 'mt',
        loadChildren: () => import('./feature/mt/mt.routes').then(m => m.MT_ROUTES)
      },
      {
        path: 'demo',
        loadComponent: () => import('./feature/demo/demo.component').then(m => m.DemoComponent)
      }
    ]
  },
  { path: '**', redirectTo: '' }
];
