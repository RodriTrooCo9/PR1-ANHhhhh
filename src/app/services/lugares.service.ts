// src/app/servicios/lugares.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators'; // Importa el operador 'map'

// Define la interfaz para el objeto que esperas de la API
export interface LugarEmision {
  name: string;
  code: string;
}

// Interfaz para la respuesta completa de la API
interface ApiResponse {
  elementos: {
    id_departamento: number;
    id_pais: number;
    nombre_departamento: string;
    abrev_int: string;
    abrev2: string;
    abrev3: string;
  }[];
}

@Injectable({
  providedIn: 'root'
})
export class LugaresService {
  private apiUrl = 'http://172.16.51.69:8081/api/Departamento';

  constructor(private http: HttpClient) { }

  getLugaresEmision(): Observable<LugarEmision[]> {
    return this.http.get<ApiResponse>(this.apiUrl).pipe(
      map(response => {
        // Mapea cada elemento del array 'elementos'
        return response.elementos.map(item => ({
          // Transforma la respuesta de la API a la estructura deseada
          name: item.nombre_departamento,
          code: item.abrev3
        }));
      })
    );
  }
  // src/app/servicios/lugares.service.ts
getDepartamentoById(id: number): Observable<any> {
  const url = `${this.apiUrl}/${id}`; 
  return this.http.get(url);
}
}