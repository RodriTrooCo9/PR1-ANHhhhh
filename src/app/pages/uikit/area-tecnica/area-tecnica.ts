import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

// Módulos de PrimeNG
import { PanelModule } from 'primeng/panel';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { DialogModule } from 'primeng/dialog';
import { CardModule } from 'primeng/card';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';

// Interfaz para la estructura de los registros
export interface Registro {
    id: number;
    nombre: string;
    tipo: 'Empresa' | 'Empleado';
    fechaRegistro: Date;
    estado: 'Pendiente' | 'Aprobado' | 'Rechazado';
    detalles: {
        informacion: string;
        documentosAdjuntos?: string[];
    }
}

@Component({
    selector: 'app-area-tecnica',
    standalone: true,
    imports: [
        CommonModule,
        PanelModule,
        TableModule,
        ButtonModule,
        TagModule,
        TooltipModule,
        DialogModule,
        CardModule,
        IconFieldModule,
        InputIconModule,
        InputTextModule
    ],
    templateUrl: './area-tecnica.html',
    styleUrls: ['./area-tecnica.scss']
})
export class AreaTecnica implements OnInit {

    registros: Registro[] = [];
    loading: boolean = true;
    
    displayDialog: boolean = false;
    selectedRegistro: Registro | null = null;

    ngOnInit(): void {
        this.registros = this.generarRegistrosDeEjemplo();
        this.loading = false;
    }

    generarRegistrosDeEjemplo(): Registro[] {
        return [
            {
                id: 1,
                nombre: 'Tech Innovate S.A.',
                tipo: 'Empresa',
                fechaRegistro: new Date('2024-05-20'),
                estado: 'Pendiente',
                detalles: {
                    informacion: 'Empresa de desarrollo de software con 150 empleados.',
                    documentosAdjuntos: ['Formulario de Registro', 'RUC', 'Acta de Constitución']
                }
            },
            {
                id: 2,
                nombre: 'Ana Rodríguez',
                tipo: 'Empleado',
                fechaRegistro: new Date('2024-05-21'),
                estado: 'Pendiente',
                detalles: {
                    informacion: 'Nuevo empleado en el área de marketing.',
                    documentosAdjuntos: ['Contrato', 'Copia de Cédula']
                }
            },
            {
                id: 3,
                nombre: 'Global Solutions Ltda.',
                tipo: 'Empresa',
                fechaRegistro: new Date('2024-05-18'),
                estado: 'Aprobado',
                detalles: {
                    informacion: 'Empresa consultora. Se verificaron los datos y se activó la cuenta con éxito.',
                    documentosAdjuntos: ['Formulario de Registro', 'RUC']
                }
            },
            {
                id: 4,
                nombre: 'Carlos Mendoza',
                tipo: 'Empleado',
                fechaRegistro: new Date('2024-05-19'),
                estado: 'Rechazado',
                detalles: {
                    informacion: 'Los datos de contacto no coincidían con los del formulario.',
                }
            },
        ];
    }

    getSeverity(estado: string): string {
        switch (estado) {
            case 'Aprobado':
                return 'success';
            case 'Pendiente':
                return 'warning';
            case 'Rechazado':
                return 'danger';
            default:
                return 'info';
        }
    }

    onGlobalFilter(table: any, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }

    revisarRegistro(registro: Registro) {
        this.selectedRegistro = registro;
        this.displayDialog = true;
    }
    
    aprobarRegistro(registro: Registro) {
        registro.estado = 'Aprobado';
        this.displayDialog = false;
        
        // Simular el envío de mensaje al componente de generación de PDF
        this.enviarMensajeGenerarPdf(registro.id);

        // Eliminar el registro de la lista
        this.eliminarRegistro(registro);
    }
    
    rechazarRegistro(registro: Registro) {
        registro.estado = 'Rechazado';
        this.displayDialog = false;
        
        // Eliminar el registro de la lista
        this.eliminarRegistro(registro);
    }
    
    private eliminarRegistro(registro: Registro) {
        const index = this.registros.findIndex(r => r.id === registro.id);
        if (index > -1) {
            this.registros.splice(index, 1);
            // Actualizar la tabla para que los cambios se reflejen
            this.registros = [...this.registros];
        }
    }

    private enviarMensajeGenerarPdf(registroId: number) {
        console.log(`Mensaje enviado: El registro con ID ${registroId} ha sido aprobado. Puede proceder a generar el PDF.`);
        // En un caso real, aquí se usaría un servicio o un EventEmitter para comunicar
        // la aprobación y los datos necesarios al componente/servicio de PDF.
    }
}