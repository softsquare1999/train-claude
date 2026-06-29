import { AbstractControl } from '@angular/forms';

/** selector for control hosts that Angular marks with the .ng-invalid class (app-select / app-textbox etc.) */
const INVALID_CONTROL_SELECTOR =
  '.ng-invalid[formcontrolname], .ng-invalid[formControlName], .ng-invalid[formgroupname]';

/**
 * Host components whose focus opens an overlay (dropdown / calendar). Skip auto-focus for these
 * so validation-scroll doesn't pop their panel open — just scroll to them.
 */
const OVERLAY_HOST_TAGS = ['APP-SELECT', 'APP-MULTISELECT', 'APP-DATEPICKER'];

/**
 * Smoothly scrolls to the first control that fails validation and focuses it
 * @param scope limits the search scope (e.g. a form/card element) — if not specified, searches the whole page
 */
export function scrollToFirstInvalid(scope?: HTMLElement | null): void {
  try {
    const root: ParentNode = scope ?? document;
    const target = root.querySelector<HTMLElement>(INVALID_CONTROL_SELECTOR);
    if (!target) return;

    target.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Skip focus for select/datepicker — focusing them auto-opens the dropdown/calendar
    if (OVERLAY_HOST_TAGS.includes(target.tagName)) return;

    const focusable = target.matches('input, textarea')
      ? target
      : target.querySelector<HTMLElement>('input, textarea, [tabindex]');
    focusable?.focus({ preventScroll: true });
  } catch (error) {
    console.error('scrollToFirstInvalid failed', error);
  }
}

/**
 * Validates the form: marks all fields as touched (so required messages appear), and if invalid
 * scrolls to the first failing field — returns true when the form is valid
 *
 *   if (!markTouchedAndScroll(this.form, hostEl)) return;  // stop if invalid
 *
 * @param scope scope for searching the failing field (important when there are multiple forms on one page)
 */
export function markTouchedAndScroll(control: AbstractControl, scope?: HTMLElement | null): boolean {
  control.markAllAsTouched();
  if (control.valid) return true;
  // wait for Angular to render the .ng-invalid class before scrolling
  setTimeout(() => scrollToFirstInvalid(scope), 0);
  return false;
}
