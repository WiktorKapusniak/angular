import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { LoginRequest, RegisterRequest, AuthResponse } from '../models/auth.models';
import { environment } from '../environments/environment';
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  public register(registerData: RegisterRequest): Observable<{ message: string }> {
    const register = {
      email: registerData.email,
      password: registerData.password,
      pesel: registerData.pesel,
      address: {
        street: registerData.address.street,
        city: registerData.address.city,
        zipCode: registerData.address.zipCode,
        flatNumber: registerData.address.flatNumber,
      },
    };

    return this.http.post<{ message: string }>(environment.url + '/api/auth/register', register);
  }

  private saveToken(token: string): void {
    localStorage.setItem('auth_token', token);
  }

  public login(loginData: LoginRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(environment.url + '/api/auth/login', loginData)
      .pipe(tap((response) => this.saveToken(response.token)));
  }

  public logout(): void {
    localStorage.removeItem('auth_token');
    void this.router.navigate(['/auth/login']);
  }

  public getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  public isLoggedIn(): boolean {
    return this.getToken() !== null;
  }
}
