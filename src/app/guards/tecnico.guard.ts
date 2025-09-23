import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class TecnicoGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) { }

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const userRole = this.authService.getCurrentUserRole();

    if (userRole === 'Tecnico' || userRole === 'Desarrollador') {
      return true;
    } else {
      this.router.navigate(['/acceso-denegado']);
      return false;
    }
  }
}