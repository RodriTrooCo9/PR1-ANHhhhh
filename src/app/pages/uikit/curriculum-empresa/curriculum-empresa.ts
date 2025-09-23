import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { catchError, of, tap } from 'rxjs';

// Define las interfaces para la estructura de la API
export interface ApiResponse {
  elementos: any[];
  total_registros: number;
  pagina_actual: number;
  tamano_pagina: number;
  total_paginas: number;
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

@Component({
  selector: 'app-curriculum-empresa',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './curriculum-empresa.html',
  styleUrls: ['./curriculum-empresa.scss']
})
export class CurriculumEmpresa implements OnInit {
  entidadData: Entidad | null = null;
  isLoading = true;
  error = false;

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.getEntidadData();
  }

  getEntidadData(): void {
    this.isLoading = true;
  
    const apiUrl = '/api/Entidad'; 

    this.http.get<ApiResponse>(apiUrl)
      .pipe(
        tap(response => console.log('Respuesta de la API:', response)),
        catchError(err => {
          this.isLoading = false;
          this.error = true;
          console.error('Error al obtener datos:', err);
          return of(null);
        })
      )
      .subscribe(response => {
        this.isLoading = false;
        if (response && response.elementos && response.elementos.length > 0) {
          this.entidadData = response.elementos[0] as Entidad;
        } else {
          this.entidadData = null;
        }
      });
  }
}