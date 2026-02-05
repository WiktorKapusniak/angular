import { FormControl, FormGroup } from '@angular/forms';

export interface UserForm {
  readonly email: FormControl<string | null>;
  readonly pesel: FormControl<string | null>;
  readonly address: FormGroup<AddressForm>;
  readonly password: FormControl<string | null>;
  readonly confirmPassword: FormControl<string | null>;
}

export interface AddressForm {
  readonly city: FormControl<string | null>;
  readonly zipCode: FormControl<string | null>;
  readonly street: FormControl<string | null>;
  readonly flatNumber: FormControl<string | null>;
}
