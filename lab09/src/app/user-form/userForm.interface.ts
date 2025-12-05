import { FormControl } from '@angular/forms';

export interface UserForm {
  name: FormControl<string | null>;
  surname: FormControl<string | null>;
  email: FormControl<string | null>;
}
