import { Routes } from '@angular/router';

/**
 * Master (EREMT01–16) — route slug = lowercase program code
 *
 * Add a new screen following this pattern (example EREMT04 user management):
 *
 *   {
 *     path: 'eremt04',
 *     loadComponent: () =>
 *       import('./eremt04/list/eremt04.component').then(m => m.Eremt04Component),
 *     data: { code: 'EREMT04', title: 'User Management' },
 *   },
 *
 * suffix A/B/C = sub-screens of the same feature → split into subfolders
 *   e.g. EREMT01A search = list/, EREMT01B view = view/, EREMT01C register = form/
 */
export const MT_ROUTES: Routes = [
  // No screens yet — add routes per the pattern above when the actual feature is built
];
