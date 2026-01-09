import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { LoginRequest, RegisterRequest, AuthResponse } from '../models/auth.models';
import { environment } from '../environments/environment';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  public register(registerData: RegisterRequest): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(environment.url + '/api/auth/register', registerData);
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
    // this.router.navigate(['/login']);
  }

  public getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  public isLoggedIn(): boolean {
    return this.getToken() !== null;
  }
}
