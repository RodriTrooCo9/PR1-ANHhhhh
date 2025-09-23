import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { tap, catchError, map } from 'rxjs/operators';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'jwt_token';
  private readonly ROLE_CLAIM_URI = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role';

  private userRoleSubject = new BehaviorSubject<string | null>(this.getRoleFromToken());
  public userRole$ = this.userRoleSubject.asObservable();


  //authenticadion del token
  //---------------------------------------------------------
  public isAuthenticated(): boolean {
    const token = this.getToken();
    return !!token && !this.isTokenExpired(token);
  }
  private isTokenExpired(token: string): boolean{
    try{
      const decoded: any = jwtDecode(token);
      const expirationDate = new Date(0);
      expirationDate.setUTCSeconds(decoded.exp);
      return expirationDate.valueOf() < new Date().valueOf();
    }catch(e){
      return true
  } 
}

//---------------------------------------------------------
  // Usa la ruta relativa para el proxy
private loginApiUrl = '/api/auth/login'; 
private verificarApiUrl = '/api/auth/verificar';

  constructor(private http: HttpClient, private router: Router) { }

  private getRoleFromToken(): string | null {
    const token = this.getToken();
    if (token) {
      try {
        const decodedToken: any = jwtDecode(token);
        return decodedToken[this.ROLE_CLAIM_URI] || null;
      } catch (e) {
        console.error('Error al decodificar el token:', e);
        this.logout();
        return null;
      }
    }
    return null;
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  public getCurrentUserRole(): string | null {
    return this.userRoleSubject.value;
  }

  public getCurrentUserEmail(): string | null {
    const token = this.getToken();
    if (token) {
      try {
        const decodedToken: any = jwtDecode(token);
        return decodedToken.sub || null;
      } catch (e) {
        console.error('Error al decodificar el email del token:', e);
        return null;
      }
    }
    return null;
  }

  login(credentials: any): Observable<any> {
    return this.http.post<any>(this.loginApiUrl, credentials)
      .pipe(
        tap(response => {
          const token = response.token;
          localStorage.setItem(this.TOKEN_KEY, token);
          const decodedToken: any = jwtDecode(token);
          const role = decodedToken[this.ROLE_CLAIM_URI];
          this.userRoleSubject.next(role);
        }),
        catchError(error => {
          console.error('Error de login:', error);
          return throwError(() => new Error('Credenciales inválidas o error de red.'));
        }));}
  verificarCredenciales(email: string | null, password: string): Observable<boolean> {
    if (!email) {
      return throwError(() => new Error('Email de usuario no disponible.'));
    }
    const credenciales = { login: email, clave: password };
    return this.http.post<any>(this.verificarApiUrl, credenciales)
      .pipe(
        map(() => true),
        catchError(() => throwError(() => false))
      );}
  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.userRoleSubject.next(null);
    this.router.navigate(['/auth/login']);
  }}