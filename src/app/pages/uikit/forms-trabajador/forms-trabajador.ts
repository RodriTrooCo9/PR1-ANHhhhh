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
import { Usuario } from '../../../models/perfil-usuario.model';


import { MessageService } from 'primeng/api';
import { LugaresService, LugarEmision } from '../../../services/lugares.service';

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
    private lugaresService: LugaresService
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
    this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Formulario enviado.' });
    console.log('Formulario enviado:', this.trabajador);

    const nuevoUsuario: Usuario = {
      // Usar un ID temporal, en un caso real vendría de la base de datos
      id: '1', 
      nombre: this.trabajador.nombresApellidos.split(' ')[0],
      apellido: this.trabajador.nombresApellidos.split(' ').slice(1).join(' '),
      email: '', 
      telefono: this.trabajador.numeroCelular,
      fechaNacimiento: this.trabajador.fechaNacimiento,
      direccion: this.trabajador.direccionDomicilio,
      rol: 'Empleado',  
      bio: '', 
      habilidades: [],
      edad: 0, 
      ingresos: 0,  
      profesion: '',  
      avatarUrl: '' 
    };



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