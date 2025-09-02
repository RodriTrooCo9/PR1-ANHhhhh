import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { PanelModule } from 'primeng/panel';
import { MessageModule } from 'primeng/message';

@Component({
  selector: 'app-observaciones',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    CardModule,
    PanelModule,
    MessageModule
  ],
  templateUrl: './observaciones.html',
  styleUrls: ['./observaciones.scss']
})
export class Observaciones implements OnInit {
  
  @Input() tipoFormulario: 'empresa' | 'trabajador' = 'trabajador';
  @Input() observaciones: string[] = [];
  @Input() datosFormulario: any = {};
  
  sinObservaciones: boolean = true;
  documentosAceptados: string[] = []; 
  
  constructor() {}

  ngOnInit(): void {
    // Si el array de observaciones está vacío, el formulario fue aceptado
    this.sinObservaciones = this.observaciones.length === 0;

    if (this.sinObservaciones) {
      // Simulación de los documentos aceptados
      this.documentosAceptados = [
        'Formulario de datos personales',
        'Copia de Carnet de Identidad',
        'Foto de perfil',
      ];
    }
  }

  volverAFormulario() {
    console.log('Volviendo al formulario...');
    // Lógica para navegar de regreso al formulario, si es necesario
  }
}