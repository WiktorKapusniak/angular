import { FormControl, FormGroup } from '@angular/forms';

export interface UserForm {
  email: FormControl<string | null>;
  pesel: FormControl<string | null>;
  address: FormGroup<AddressForm>;
  password: FormControl<string | null>;
  confirmPassword: FormControl<string | null>;
}

export interface AddressForm {
  city: FormControl<string | null>;
  zipCode: FormControl<string | null>;
  street: FormControl<string | null>;
  flatNumber: FormControl<string | null>;
}
