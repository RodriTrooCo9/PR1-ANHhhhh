// src/app/services/usuario.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../models/perfil-usuario.model';

import { LoginRequest, LoginResponse } from '../models/auth.model'; // Define estos modelos

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  // URL base para la gestión de usuarios
  private usuariosApiUrl = 'http://172.16.51.69:8081/api/usuarios';

  // URL específica para el login
  private loginApiUrl = 'http://172.16.51.69:8081/api/auth/login';

  constructor(private http: HttpClient) { }

  /**
   * Conecta con la API para realizar el login.
   * Utiliza una petición POST con el body que contiene 'login' y 'clave'.
   */
  login(credenciales: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.loginApiUrl, credenciales);
  }

  // Métodos de gestión de usuarios
  obtenerTodos(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.usuariosApiUrl);
  }

  obtenerPorId(id: string): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.usuariosApiUrl}/${id}`);
  }

  crear(usuario: Omit<Usuario, 'id'>): Observable<Usuario> {
    return this.http.post<Usuario>(this.usuariosApiUrl, usuario);
  }

  actualizar(id: string, cambios: Partial<Usuario>): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.usuariosApiUrl}/${id}`, cambios);
  }

  eliminar(id: string): Observable<void> {
    return this.http.delete<void>(`${this.usuariosApiUrl}/${id}`);
  }
}