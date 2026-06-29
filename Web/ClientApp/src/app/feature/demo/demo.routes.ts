import { Routes } from '@angular/router';
import { unsavedChangesGuard } from '@app/core/guard/unsaved-changes.guard';

export const DEMO_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./demo.component').then((m) => m.DemoComponent),
  },
  {
    path: 'demo01',
    loadComponent: () =>
      import('./demo01/pages/list/demo01-list.component').then((m) => m.Demo01Component),
  },
  {
    path: 'demo01/detail',
    loadComponent: () =>
      import('./demo01/pages/form/demo01-form.component').then((m) => m.Demo01FormComponent),
    canDeactivate: [unsavedChangesGuard],
  },
];
