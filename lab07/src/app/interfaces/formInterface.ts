import { FormControl } from '@angular/forms';

export interface FormInterface {
  title: FormControl<string | null>;
  content: FormControl<string | null>;
}
