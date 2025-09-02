// src/app/guards/auth.service.ts
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { tap, catchError, map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { LoginRequest, LoginResponse } from '../models/auth.model';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'jwt_token';
  private readonly USER_EMAIL_KEY = 'user_email'; // Mantener el email es opcional, pero menos crítico

  private loggedIn = new BehaviorSubject<boolean>(this.hasToken());
  isLoggedIn$ = this.loggedIn.asObservable();

  // Inicializa el BehaviorSubject con el rol decodificado del token
  // Esto asegura que el rol esté disponible al recargar la página
  private userRoleSubject = new BehaviorSubject<string | null>(this.loadUserRoleFromToken());
  userRole$ = this.userRoleSubject.asObservable();

  private loginApiUrl = '/api/auth/login';
  private verificarApiUrl = '/api/auth/verificar';

  get userRole(): string | null {
    return this.userRoleSubject.value;
  }

  constructor(private router: Router, private http: HttpClient) {}

  private hasToken(): boolean {
    const token = localStorage.getItem(this.TOKEN_KEY);
    return !!token;
  }
  
  // Este método ahora es el único que decodifica el rol del token guardado
  private loadUserRoleFromToken(): string | null {
    const token = this.getToken();
    if (token) {
      try {
        const decodedToken: any = jwtDecode(token);
        // Usa 'rol' para obtener el rol del token
        const role = decodedToken['rol'];
        // Si el rol es una cadena vacía, devuelve null en su lugar
        return role || null; 
      } catch (e) {
        console.error('Error decoding the token:', e);
        return null;
      }
    }
    return null;
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getCurrentUserRole(): string | null {
    // Siempre decodifica el rol del token para asegurar que no ha sido manipulado
    return this.loadUserRoleFromToken();
  }

  getCurrentUserEmail(): string | null {
    // Decodifica el email del token en lugar de localStorage para mayor seguridad
    const token = this.getToken();
    if (token) {
      try {
        const decodedToken: any = jwtDecode(token);
        return decodedToken.sub || null;
      } catch (e) {
        console.error('Error decoding email from token:', e);
        return null;
      }
    }
    return null;
  }

  login(credentials: LoginRequest): Observable<any> {
    return this.http.post<LoginResponse>(this.loginApiUrl, credentials)
      .pipe(
        tap(response => {
          const token = response.token;
          localStorage.setItem(this.TOKEN_KEY, token);

          const decodedToken: any = jwtDecode(token);
          const role = decodedToken['rol'];
          const email = decodedToken.sub;

          // Ya no es necesario guardar el rol y el email en localStorage por separado
          this.loggedIn.next(true);
          this.userRoleSubject.next(role);

          console.log(`Login successful for ${email} with role: ${role}`);
        }),
        catchError(error => {
          console.error('Login error:', error);
          return throwError(() => new Error('Invalid credentials or network error.'));
        })
      );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    // Elimina también las claves obsoletas si todavía están ahí para limpiar
    localStorage.removeItem('user_role');
    localStorage.removeItem(this.USER_EMAIL_KEY);
    
    this.loggedIn.next(false);
    this.userRoleSubject.next(null);
    this.router.navigate(['/auth/login']);
    console.log('Logout successful');
  }

  isLoggedIn(): boolean {
    return this.hasToken();
  }

  verificarCredenciales(email: string | null, password: string): Observable<boolean> {
    if (!email) {
      return throwError(() => new Error('User email not available.'));
    }
    const credenciales = { login: email, clave: password };
    return this.http.post(this.verificarApiUrl, credenciales)
      .pipe(
        map(() => true),
        catchError((error) => {
          console.log('Credential verification error:', error);
          return throwError(() => false);
        })
      );
  }
}