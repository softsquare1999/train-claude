import { Routes } from '@angular/router';
import { demo01Resolver } from './demo01/demo01.resolver';

export const DEMO_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./demo.component').then((m) => m.DemoComponent),
  },
  {
    path: 'master',
    loadComponent: () =>
      import('./demo-master/pages/list/demo-master.component').then((m) => m.DemoMasterComponent),
  },
  {
    path: 'master/form',
    loadComponent: () =>
      import('./demo-master/pages/form/demo-master-form.component').then((m) => m.DemoMasterFormComponent),
  },
  {
    path: 'demo01',
    loadComponent: () =>
      import('./demo01/demo01.component').then((m) => m.Demo01Component),
    resolve: { demo01: demo01Resolver },
  },
];
