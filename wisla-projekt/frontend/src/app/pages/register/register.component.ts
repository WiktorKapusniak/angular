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
  public readonly registerForm = new FormGroup({
    /* eslint-disable @typescript-eslint/unbound-method */
    email: new FormControl('', [Validators.required, Validators.email]),
    pesel: new FormControl('', [Validators.required, Validators.pattern(/^\d{11}$/)]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    confirmPassword: new FormControl('', [Validators.required]),
    /* eslint-enable @typescript-eslint/unbound-method */
  });

  public isLoading = false;
  public errorMessage = '';

  public onSubmit(): void {
    this.isLoading = true;
    this.errorMessage = '';

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();

      return;
    }

    if (this.password.value !== this.confirmPassword.value) {
      this.errorMessage = 'Powtórzone hasło nie jest zgodne.';

      return;
    }

    this.authService.register(this.registerForm.value as RegisterRequest).subscribe({
      next: (_response) => {
        this.isLoading = false;
        void this.router.navigate(['/login']);
      },
      error: (err: { error?: { message?: string } }) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Błąd rejestracji. Sprawdź dane i spróbuj ponownie.';
        console.error('Błąd rejestracji:', err);
      },
    });
  }
  public get email(): FormControl {
    return this.registerForm.get('email') as FormControl;
  }

  public get pesel(): FormControl {
    return this.registerForm.get('pesel') as FormControl;
  }
  public get password(): FormControl {
    return this.registerForm.get('password') as FormControl;
  }

  public get confirmPassword(): FormControl {
    return this.registerForm.get('confirmPassword') as FormControl;
  }
}
