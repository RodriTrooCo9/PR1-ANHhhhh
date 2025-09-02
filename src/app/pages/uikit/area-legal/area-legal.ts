import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

// Módulos de PrimeNG
import { PanelModule } from 'primeng/panel';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { BadgeModule } from 'primeng/badge';
import { TooltipModule } from 'primeng/tooltip';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog'; // 👈 Importa el módulo de Diálogo

// Interfaz para la estructura de los documentos
export interface DocumentoLegal {
    id: number;
    nombre: string;
    tipo: 'Empresa' | 'Empleado';
    propietario: string;
    fechaSubida: Date;
    estado: 'Pendiente' | 'Aprobado' | 'Rechazado' | 'En Revisión';
    detalles: string; // 👈 Agregamos un campo de detalles
    urlArchivo?: string; // 👈 Opcional, para simular la URL de un archivo
}

@Component({
    selector: 'app-area-legal',
    standalone: true,
    imports: [
        CommonModule,
        PanelModule,
        CardModule,
        TableModule,
        ButtonModule,
        TagModule,
        BadgeModule,
        TooltipModule,
        IconFieldModule,
        InputIconModule,
        InputTextModule,
        DialogModule 
    ],
    templateUrl: './area-legal.html',
    styleUrls: ['./area-legal.scss']
})
export class AreaLegal implements OnInit {

    documentos: DocumentoLegal[] = [];
    loading: boolean = true;
    
    // Variables para el modal
    displayDialog: boolean = false;
    selectedDocument: DocumentoLegal | null = null;

    resumen = {
        totalDocumentos: 0,
        pendientes: 0,
        aprobados: 0,
        rechazados: 0
    };

    ngOnInit(): void {
        this.documentos = this.generarDocumentosDeEjemplo();
        this.calcularResumen();
        this.loading = false;
    }

    generarDocumentosDeEjemplo(): DocumentoLegal[] {
        return [
            { 
                id: 1, 
                nombre: 'Contrato Juan Pérez', 
                tipo: 'Empleado', 
                propietario: 'Juan Pérez', 
                fechaSubida: new Date('2024-05-10'), 
                estado: 'Pendiente',
                detalles: 'Contrato de trabajo por plazo indefinido. Incluye cláusulas de confidencialidad y no competencia.',
                urlArchivo: 'assets/contrato_juan.pdf'
            },
            { 
                id: 2, 
                nombre: 'Poder General Empresa XYZ', 
                tipo: 'Empresa', 
                propietario: 'Empresa XYZ', 
                fechaSubida: new Date('2024-05-11'), 
                estado: 'Pendiente',
                detalles: 'Poder general y suficiente otorgado para realizar trámites legales y representaciones en nombre de la empresa.',
                urlArchivo: 'assets/poder_empresa.pdf'
            },
            { 
                id: 3, 
                nombre: 'Estatutos Constitutivos', 
                tipo: 'Empresa', 
                propietario: 'Empresa ABC', 
                fechaSubida: new Date('2024-04-25'), 
                estado: 'Aprobado',
                detalles: 'Documento legal que establece la estructura y funcionamiento de la empresa.',
                urlArchivo: 'assets/estatutos.pdf'
            },
            { 
                id: 4, 
                nombre: 'Certificado de Nacimiento María', 
                tipo: 'Empleado', 
                propietario: 'María Solís', 
                fechaSubida: new Date('2024-05-08'), 
                estado: 'Aprobado',
                detalles: 'Copia digital del certificado de nacimiento para fines de registro interno.',
                urlArchivo: 'assets/certificado_maria.pdf'
            },
            { 
                id: 5, 
                nombre: 'Poder Específico', 
                tipo: 'Empresa', 
                propietario: 'Empresa XYZ', 
                fechaSubida: new Date('2024-05-01'), 
                estado: 'Rechazado',
                detalles: 'Poder para un trámite específico. Fue rechazado por contener errores en la numeración del folio.',
                urlArchivo: 'assets/poder_rechazado.pdf'
            },
            { 
                id: 6, 
                nombre: 'Contrato de Suministro', 
                tipo: 'Empresa', 
                propietario: 'Empresa ABC', 
                fechaSubida: new Date('2024-05-12'), 
                estado: 'Pendiente',
                detalles: 'Acuerdo de suministro de materia prima para el periodo 2024-2025. Pendiente de revisión de cláusulas.',
                urlArchivo: 'assets/contrato_suministro.pdf'
            },
            { 
                id: 7, 
                nombre: 'Copia CI Carlos Mendoza', 
                tipo: 'Empleado', 
                propietario: 'Carlos Mendoza', 
                fechaSubida: new Date('2024-05-12'), 
                estado: 'En Revisión',
                detalles: 'Copia del documento de identidad personal para validación de datos del empleado.',
                urlArchivo: 'assets/ci_carlos.pdf'
            },
        ];
    }

    calcularResumen() {
        this.resumen.totalDocumentos = this.documentos.length;
        this.resumen.pendientes = this.documentos.filter(d => d.estado === 'Pendiente' || d.estado === 'En Revisión').length;
        this.resumen.aprobados = this.documentos.filter(d => d.estado === 'Aprobado').length;
        this.resumen.rechazados = this.documentos.filter(d => d.estado === 'Rechazado').length;
    }
    
    getSeverity(estado: string): string {
        switch (estado) {
            case 'Aprobado':
                return 'success';
            case 'Pendiente':
            case 'En Revisión':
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

    // Método que abre el modal
    revisarDocumento(doc: DocumentoLegal) {
        this.selectedDocument = doc;
        this.displayDialog = true;
        // Opcional: cambiar el estado del documento al abrirlo para revisión
        if (doc.estado === 'Pendiente') {
            doc.estado = 'En Revisión';
        }
    }
    
    aprobarDocumento(doc: DocumentoLegal) {
        doc.estado = 'Aprobado';
        this.calcularResumen();
        this.displayDialog = false; // Cierra el modal
    }
    
    rechazarDocumento(doc: DocumentoLegal) {
        doc.estado = 'Rechazado';
        this.calcularResumen();
        this.displayDialog = false; // Cierra el modal
    }
}