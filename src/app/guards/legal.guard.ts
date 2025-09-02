// src/app/guards/legal.guard.ts

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const legalGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  if (authService.userRole === 'Legal' || authService.userRole === 'Desarrollador') {
    return true;
  } else {
    router.navigate(['/auth/access-denied']);
    return false;
  }
};