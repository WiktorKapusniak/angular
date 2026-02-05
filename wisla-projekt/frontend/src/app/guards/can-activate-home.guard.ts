import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { map } from 'rxjs';

export const canActivateHomeGuard: CanActivateFn = (_route, _state) => {
  const router = inject(Router);
  const token = localStorage.getItem('auth_token');
  const authService = inject(AuthService);

  if (!token) {
    void router.navigate(['/login']);

    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_id');

    return false;
  }

  return authService.verifyToken(token).pipe(
    map((response: { valid: boolean }) => {
      if (response.valid) {
        return true;
      }
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_id');
      void router.navigate(['/login']);

      return false;
    }),
  );
};
