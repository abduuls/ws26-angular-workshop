import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[appNotFutureDate]',
  providers: [{ provide: NG_VALIDATORS, useExisting: NotFutureDateDirective, multi: true }]
})
export class NotFutureDateDirective implements Validator {

  validate(control: AbstractControl): ValidationErrors | null {
    // Field empty? Let "required" handle that.
    if (!control.value) {
      return null;
    }

    // Today's date as text, e.g. "2026-11-28" (your local time)
    const now = new Date();
    const today = now.getFullYear() + '-' +
      String(now.getMonth() + 1).padStart(2, '0') + '-' +
      String(now.getDate()).padStart(2, '0');

    // Later than today? Return an error. Otherwise: OK.
    return control.value > today ? { futureDate: true } : null;
  }
}