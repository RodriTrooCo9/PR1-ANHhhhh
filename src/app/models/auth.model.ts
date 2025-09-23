// src/app/models/auth.model.ts

/**
 * Interfaz para las credenciales de inicio de sesión.
 */
export interface LoginCredentials {
  login: string;
  clave: string;
}

/**
 * Interfaz para la respuesta de la API de inicio de sesión.
 */
export interface LoginResponse {
  token: string;
}