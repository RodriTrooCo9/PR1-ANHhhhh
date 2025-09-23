// src/app/guards/role.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Obtén el rol(es) requerido(s) de la configuración de la ruta
  const requiredRoles = route.data['roles'] as Array<string>;

  if (!requiredRoles || requiredRoles.length === 0) {
    return true; // No se requiere ningún rol, permite el acceso
  }

  // Corregido: Accede a la propiedad "userRole" del servicio
  // Suscríbete al Observable para obtener el valor actual del rol
  let hasAccess = false;
  authService.userRole$.subscribe(userRole => {
    if (!userRole) {
      authService.logout();
      router.navigate(['/login']);
      hasAccess = false;
      return;
    }

    if (requiredRoles.includes(userRole)) {
      hasAccess = true;
    } else {
      console.warn(`Acceso denegado: El usuario con rol "${userRole}" intentó acceder a una ruta que requiere roles: ${requiredRoles.join(', ')}`);
      router.navigate(['/accessdenied']);
      hasAccess = false;
    }
  });
  return hasAccess;
};