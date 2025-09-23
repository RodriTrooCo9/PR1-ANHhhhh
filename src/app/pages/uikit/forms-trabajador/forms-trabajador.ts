// src/app/componentes/formulario-empleado/formulario-empleado.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { PanelModule } from 'primeng/panel';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { FileUploadModule } from 'primeng/fileupload';
import { CheckboxModule } from 'primeng/checkbox';
import { ToastModule } from 'primeng/toast';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker'; 
import { PerfilService } from '../../../services/perfil.service';
import { Persona } from '../../../models/persona.model';
import { MessageService } from 'primeng/api';
import { LugaresService, LugarEmision } from '../../../services/lugares.service';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-formulario-empleado',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    PanelModule,
    ButtonModule,
    InputTextModule,
    FileUploadModule,
    CheckboxModule,
    ToastModule,
    InputGroupModule,
    InputGroupAddonModule,
    SelectModule,
    DatePickerModule,
    
  ],
  templateUrl: './forms-trabajador.html',
  styleUrls: ['./forms-trabajador.scss'],
  providers: [MessageService]
})
export class FormsTrabajador implements OnInit {

 trabajador: any = {};
  calendarValue: any = null;
  
  experiencias: any[] = [{ empresa: '', cargo: '', fechaInicio: null, fechaFin: null }];

  lugaresEmision: LugarEmision[] = [];

  tiposContrato = [
    { name: 'Plazo Fijo', code: 'FIJO' },
    { name: 'Indefinido', code: 'INDEFINIDO' },
  ];

  constructor(
    private messageService: MessageService,
    private perfilService: PerfilService,
    private lugaresService: LugaresService,
    private http: HttpClient
  ) { }

  ngOnInit(): void {
    this.trabajador = {
      tieneTituloProfesional: false
    };
    this.lugaresService.getLugaresEmision().subscribe(
      (data) => {
        this.lugaresEmision = data;
        console.log('Lugares de emisión cargados desde la API:', this.lugaresEmision);
      },
      (error) => {
        console.error('Error al cargar los lugares de emisión:', error);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los lugares de emisión.' });
      }
    )
  }
  enviarFormulario() {

   const personaData: Persona = {
    nombre: this.trabajador.nombre,
    primer_apellido: this.trabajador.primer_apellido,
    segundo_apellido: this.trabajador.segundo_apellido || '', // Usar un valor por defecto si es opcional
    fecha_nacimiento: this.trabajador.fechaNacimiento ? new Date(this.trabajador.fechaNacimiento).toISOString().split('T')[0] : '',
    numero_identificacion: this.trabajador.ciNumero,
    complemento: this.trabajador.ciLugarEmision?.code || '',
    genero: '1',
    direccion: this.trabajador.direccionDomicilio,
    telefono: this.trabajador.numeroCelular,
    correo: this.trabajador.correo
  };

    const apiUrl = '/api/Persona';

    this.http.post(apiUrl, personaData).subscribe({
      next: (response) => {
        console.log('Respuesta del servidor:', response);
        this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Datos de la persona enviados correctamente.' });
      },
      error: (err: HttpErrorResponse) => {
        console.error('Error al enviar los datos:', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Hubo un problema al enviar el formulario. ' + err.statusText });
      }
    });
  }


   agregarExperiencia() {
    if (this.experiencias.length < 5) {
      this.experiencias.push({ empresa: '', cargo: '', fechaInicio: null, fechaFin: null });
    } else {
      this.messageService.add({ severity: 'warn', summary: 'Límite alcanzado', detail: 'No puedes agregar más de 5 experiencias laborales.' });
    }
  }

  limpiarFormulario() {
    this.trabajador = {
      tieneTituloProfesional: false
    };
    this.messageService.add({ severity: 'info', summary: 'Limpiado', detail: 'Formulario reiniciado.' });
  }

  onUpload(event: any, tipo: string) {
    this.messageService.add({ severity: 'info', summary: 'Archivo Subido', detail: event.files[0].name });
  }
}