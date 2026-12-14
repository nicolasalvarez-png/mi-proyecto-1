import { Directive, forwardRef, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[appMinLengthCustom]',
  standalone: false,
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => MinLengthCustomDirective),
      multi: true,
    },
  ],
})
export class MinLengthCustomDirective implements Validator {
  @Input('appMinLengthCustom') minLen = 3;

  validate(control: AbstractControl): ValidationErrors | null {
    const value = (control.value || '').trim();
    if (value.length > 0 && value.length < Number(this.minLen)) {
      return { minLengthCustom: { requiredLength: this.minLen, actualLength: value.length } };
    }
    return null;
  }
}