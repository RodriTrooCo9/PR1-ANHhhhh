// src/app/guards/auth.interceptor.ts
import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { MenuItem } from 'primeng/api';

export interface CustomMenuItem extends MenuItem {
  roles?: string[];
  
}
export interface Perfil {
  id_perfil: number;
  descripcion: string;
  area: string;
  id_unidad: number;
}

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.authService.getToken();

    if (token) {
      // Clones the request and adds the authorization header
      const cloned = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      return next.handle(cloned);
    }

    // If there is no token, it simply passes the original request
    return next.handle(req);
  }
}