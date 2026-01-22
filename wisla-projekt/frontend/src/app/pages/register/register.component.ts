import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { AuthService } from '../../services/auth.service';
import { RegisterRequest } from '../../models/auth.models';
import { UserForm, AddressForm } from '../../models/user-form.model';
@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    CardModule,
    FloatLabelModule,
    RouterLink,
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  protected UserForm = new FormGroup<UserForm>({
    /* eslint-disable @typescript-eslint/unbound-method */

    email: new FormControl<string | null>('', [Validators.required, Validators.email]),
    pesel: new FormControl<string | null>('', [Validators.required, Validators.pattern(/^\d{11}$/)]),
    address: new FormGroup<AddressForm>({
      street: new FormControl<string | null>('', [Validators.required]),
      city: new FormControl<string | null>('', [Validators.required]),
      zipCode: new FormControl<string | null>('', [Validators.required, Validators.pattern(/^\d{2}-\d{3}$/)]),
      flatNumber: new FormControl<string | null>('', [Validators.required]),
    }),
    password: new FormControl<string | null>('', [Validators.required, Validators.minLength(6)]),
    confirmPassword: new FormControl<string | null>('', [Validators.required]),
    /* eslint-enable @typescript-eslint/unbound-method */
  });

  public isLoading = false;
  public errorMessage = '';

  public onSubmit(): void {
    this.isLoading = true;
    this.errorMessage = '';

    if (this.UserForm.invalid) {
      this.UserForm.markAllAsTouched();

      return;
    }

    if (this.UserForm.controls.password.value !== this.UserForm.controls.confirmPassword.value) {
      this.errorMessage = 'Powtórzone hasło nie jest zgodne.';

      return;
    }
    console.log(this.UserForm.value);

    this.authService.register(this.UserForm.value as RegisterRequest).subscribe({
      next: (_response) => {
        this.isLoading = false;
        void this.router.navigate(['/auth/login']);
      },
      error: (err: { error?: { message?: string } }) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Błąd rejestracji. Sprawdź dane i spróbuj ponownie.';
        console.error('Błąd rejestracji:', err);
      },
    });
  }
}
