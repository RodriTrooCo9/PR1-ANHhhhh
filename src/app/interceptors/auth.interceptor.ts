// src/app/interceptors/auth.interceptor.ts
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const authToken = authService.getToken();

  console.log('Interceptor: Solicitud interceptada:', req.url);
  console.log('Interceptor: Token obtenido:', authToken);

  // Define la URL de la API de login.
  const loginUrl = '/api/auth/login';

  // Solo añade el token si existe y la solicitud NO es a la URL de login.
  if (authToken && req.url.startsWith('/api') && req.url !== loginUrl) {
    console.log('Interceptor: Añadiendo token al encabezado Authorization.');
    const authRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${authToken}`
      }
    });
    return next(authRequest);
  }

  console.log('Interceptor: No se añadió el token, es la URL de login o no es una URL de API:', req.url);
  return next(req);
};