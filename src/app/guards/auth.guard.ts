import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

// Este es el guard funcional (desde Angular v14)
export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  
  // Lógica de simulación para verificar si el usuario está autenticado
  const isAuthenticated = true; // Por ahora, lo ponemos en 'true' para probar

  if (isAuthenticated) {
    return true; // Permite el acceso a la ruta
  } else {
    // Si no está autenticado, redirige al usuario a la página de inicio o de login
    router.navigate(['/login']);
    return false; // Bloquea el acceso a la ruta
  }
};