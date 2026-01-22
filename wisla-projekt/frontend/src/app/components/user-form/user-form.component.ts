/* eslint-disable @typescript-eslint/unbound-method */
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { AuthService } from '../../services/auth.service';
import { RegisterRequest } from '../../models/auth.models';
import { UserForm, AddressForm } from '../../models/user-form.model';
@Component({
  selector: 'app-user-form',
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    CardModule,
    FloatLabelModule,
    RouterLink,
  ],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss',
})
export class UserFormComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  protected modeSignal = signal<'register' | 'edit'>('register');

  protected UserForm = new FormGroup<UserForm>({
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
  });
  public isLoading = false;
  public errorMessage = '';

  public ngOnInit(): void {
    this.modeSignal.set(this.route.snapshot.data['mode']);
    const mode = this.modeSignal();
    if (mode === 'edit') {
      const response = this.authService.getUser(localStorage.getItem('user_id') || '');
      response.subscribe({
        next: (userData) => {
          console.log(userData);
          this.UserForm.patchValue({
            email: userData.email,
            pesel: userData.pesel,
            address: {
              street: userData.address.street,
              city: userData.address.city,
              zipCode: userData.address.zipCode,
              flatNumber: userData.address.flatNumber,
            },
          });
        },
        error: (err) => {
          console.error('Błąd pobierania danych użytkownika:', err);
        },
      });
    }
  }

  public onSubmit(): void {
    if (this.modeSignal() === 'register') {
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
    } else {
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

      this.authService
        .updateProfile(localStorage.getItem('user_id') || '', this.UserForm.value as RegisterRequest)
        .subscribe({
          next: (_response) => {
            this.isLoading = false;
          },
          error: (err: { error?: { message?: string } }) => {
            this.isLoading = false;
            this.errorMessage = err.error?.message || 'Błąd aktualizacji profilu. Sprawdź dane i spróbuj ponownie.';
            console.error('Błąd aktualizacji profilu:', err);
          },
        });
    }
  }
}
