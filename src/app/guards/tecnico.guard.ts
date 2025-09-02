// src/app/guards/tecnico.guard.ts

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const tecnicoGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Accede a la nueva propiedad que devuelve el valor actual
  if (authService.userRole === 'Tecnico' || authService.userRole === 'Desarrollador') {
    return true;
  } else {
    router.navigate(['/auth/access-denied']);
    return false;
  }
};