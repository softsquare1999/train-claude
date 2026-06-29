import { CanDeactivateFn } from '@angular/router';

/**
 * Components guarded by {@link unsavedChangesGuard} implement this so the guard can
 * ask them whether it is safe to leave (e.g. no unsaved edits, or the user confirmed).
 */
export interface CanComponentDeactivate {
  /** Return true to allow navigation, or a Promise resolving to the user's choice. */
  canDeactivate(): boolean | Promise<boolean>;
}

/**
 * Route guard that defers the decision to the component's `canDeactivate()`.
 * Catches every way of leaving the page (back button, browser back, route change),
 * so a single implementation covers them all.
 */
export const unsavedChangesGuard: CanDeactivateFn<CanComponentDeactivate> = (component) =>
  component?.canDeactivate ? component.canDeactivate() : true;
