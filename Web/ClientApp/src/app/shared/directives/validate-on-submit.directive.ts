import { Directive, ElementRef, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroupDirective } from '@angular/forms';
import { markTouchedAndScroll } from '../utils/form-validation.util';

@Directive({
  selector: 'form[appValidateOnSubmit]',
  standalone: true,
})
export class ValidateOnSubmitDirective {
  private readonly formDir = inject(FormGroupDirective, { optional: true, self: true });
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.formDir?.ngSubmit
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.onSubmit());
  }

  private onSubmit(): void {
    try {
      const form = this.formDir?.form;
      if (!form) return;
      markTouchedAndScroll(form, this.host.nativeElement);
    } catch (error) {
      console.error('ValidateOnSubmitDirective.onSubmit failed', error);
    }
  }
}
