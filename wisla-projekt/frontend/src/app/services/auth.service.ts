import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { LoginRequest, RegisterRequest, AuthResponse } from '../interfaces/auth.models';
import { environment } from '../environments/environment';
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  public navbarLogin = signal<string | null>(null);

  private constructor() {
    const userId = this.getUserId();
    if (userId) {
      this.getUser(userId).subscribe({
        next: (user) => this.navbarLogin.set(user.email),
        error: () => this.navbarLogin.set(null),
      });
    }
  }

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
  public updateProfile(userId: string, profileData: RegisterRequest): Observable<{ message: string }> {
    const update = {
      email: profileData.email,
      password: profileData.password,
      pesel: profileData.pesel,
      address: {
        street: profileData.address.street,
        city: profileData.address.city,
        zipCode: profileData.address.zipCode,
        flatNumber: profileData.address.flatNumber,
      },
    };
    const token = this.getToken();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    this.navbarLogin.set(profileData.email);

    return this.http.put<{ message: string }>(environment.url + `/api/users/${userId}`, update, { headers });
  }
  public getUser(userId: string): Observable<RegisterRequest> {
    const token = this.getToken();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    return this.http.get<RegisterRequest>(environment.url + `/api/users/${userId}`, { headers });
  }

  private saveToken(token: string): void {
    localStorage.setItem('auth_token', token);
  }
  private saveUserId(userId: string): void {
    localStorage.setItem('user_id', userId);
  }

  public verifyToken(token: string): Observable<{ valid: boolean }> {
    return this.http.post<{ valid: boolean }>(environment.url + '/api/auth/verify-token', { token });
  }

  public login(loginData: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(environment.url + '/api/auth/login', loginData).pipe(
      tap((response) => {
        this.saveToken(response.token);
        this.saveUserId(response.userId);
        this.navbarLogin.set(loginData.email);
      }),
    );
  }

  public logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_id');
    this.navbarLogin.set(null);
    void this.router.navigate(['/auth/login']);
  }
  public getUserId(): string | null {
    return localStorage.getItem('user_id');
  }
  public getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  public isLoggedIn(): boolean {
    return this.getToken() !== null;
  }
}
