import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const canActivateHomeGuard: CanActivateFn = (_route, _state) => {
  const router = inject(Router);
  const token = localStorage.getItem('auth_token');

  if (token) {
    return true;
  }
  void router.navigate(['/login']);

  return false;
};
