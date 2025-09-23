import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// Interfaces para tipar los datos de la API
export interface ApiResponse<T> {
  elementos: T[];
  total_registros: number;
  pagina_actual: number;
  tamano_pagina: number;
  total_paginas: number;
}

export interface Persona {
  id_persona: string;
  nombre: string;
  primer_apellido: string;
  segundo_apellido: string;
  fecha_nacimiento: string;
  numero_identificacion: string;
  complemento: string;
  genero: number;
}

export interface Entidad {
  id_entidad: string;
  tipo: string;
  sociedad: string;
  area: string;
  localidad: string;
  municipio: string;
  provincia: string;
  departamento: string;
  denominacion: string;
  sigla: string;
  estado_operacion: string;
  empadronado: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  //private readonly API_BASE_URL = 'http://172.16.51.69:8081/api';

  private readonly API_BASE_URL = '/api';

  constructor(private http: HttpClient) {}

  getEntidades(): Observable<Entidad[]> {
    return this.http.get<ApiResponse<Entidad>>(`${this.API_BASE_URL}/Entidad`).pipe(
      map(response => response.elementos)
    );
  }

  getPersonas(): Observable<Persona[]> {
    return this.http.get<ApiResponse<Persona>>(`${this.API_BASE_URL}/Persona`).pipe(
      map(  response => response.elementos)
    );
  }

  // Método para eliminar una sola entidad
  deleteEntidad(id: string): Observable<any> {
    return this.http.delete(`${this.API_BASE_URL}/Entidad/${id}`);
  }

  // Método para eliminar múltiples entidades (asumiendo que tu API soporta esta funcionalidad)
  deleteEntidades(ids: string[]): Observable<any> {
    // Si tu API no soporta el borrado en masa, deberás hacer una llamada 'DELETE' por cada ID.
    // Esta es solo una implementación de ejemplo.
    return this.http.post(`${this.API_BASE_URL}/Entidad/BulkDelete`, ids);
  }
}