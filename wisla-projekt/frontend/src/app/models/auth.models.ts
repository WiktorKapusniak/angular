export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  pesel: string;
}

export interface AuthResponse {
  token: string;
  userId: string;
}

export interface User {
  id: string;
  email: string;
  pesel: string;
  role: 'user' | 'admin';
  createdAt: Date;
}
