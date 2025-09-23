import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(AuthService); 
  const hasToken = !!authService.getToken(); 

  if (hasToken) {
    return true;
  } else {
    router.navigate(['/auth/login']); //['/auth/login']
    return false;
  }
};