export interface LoginRequest {
  readonly email: string;
  readonly password: string;
}

export interface RegisterRequest {
  readonly email: string;
  readonly password: string;
  readonly pesel: string;
}

export interface AuthResponse {
  readonly token: string;
  readonly userId: string;
}

export interface User {
  readonly id: string;
  readonly email: string;
  readonly pesel: string;
  readonly role: 'user' | 'admin';
  readonly createdAt: Date;
}
