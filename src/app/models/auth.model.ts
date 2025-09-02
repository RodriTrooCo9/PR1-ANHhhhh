export interface LoginRequest {
  login: string;
  clave: string;
}

export interface LoginResponse {
  // Define las propiedades de la respuesta del servidor aquí.
  // Por ejemplo, un token de autenticación, datos de usuario, etc.
  token: string;
  usuarioId: number;
}