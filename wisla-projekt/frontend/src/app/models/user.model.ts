export interface User {
  readonly id: string;
  readonly email: string;
  readonly pesel: string;
  readonly role: 'user' | 'admin';
  readonly createdAt: Date;
}
