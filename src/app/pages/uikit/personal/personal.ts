import { Component, OnInit, signal } from '@angular/core';
import { DataService, Entidad, Persona } from '../../../services/data.service';
import { Table } from 'primeng/table';
import { ConfirmationService, MessageService } from 'primeng/api';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 


import { ToolbarModule } from 'primeng/toolbar';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { TextareaModule } from 'primeng/textarea';
import { RadioButtonModule } from 'primeng/radiobutton';
import { InputNumberModule } from 'primeng/inputnumber';
import { RatingModule } from 'primeng/rating';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

@Component({
  selector: 'app-personal',
  standalone: true, 
  templateUrl: 'personal.html', 
  styleUrls: ['personal.scss'],
  imports: [
    CommonModule, 
    FormsModule, 
    ToolbarModule,
    ButtonModule,
    TableModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
    TagModule,
    DialogModule,
    TextareaModule,
    RadioButtonModule,
    InputNumberModule,
    RatingModule,
    ConfirmDialogModule
  ],
  providers: [ConfirmationService, MessageService]
})
export class Personal implements OnInit {
editEntidad(_t60: any) {
throw new Error('Method not implemented.');
}

  entidades = signal<Entidad[]>([]);
  personas = signal<Persona[]>([]);
  selectedEntidades: Entidad[] = [];
  expandedRows: { [key: string]: boolean } = {};
  isExpanded = false;
  deleteDialogVisible: boolean = false;
  entidadToDelete!: Entidad;
  productDialog: boolean = false; 
  submitted: boolean = false; 
  product: any = {}; 

  constructor(
    private dataService: DataService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.dataService.getEntidades().subscribe({
      next: (data) => this.entidades.set(data),
      error: (err) => console.error('Error al cargar entidades:', err)
    });

    this.dataService.getPersonas().subscribe({
      next: (data) => this.personas.set(data),
      error: (err) => console.error('Error al cargar personas:', err)
    });
  }

  onGlobalFilter(table: Table, event: Event) {
    const input = event.target as HTMLInputElement;
    table.filterGlobal(input.value, 'contains');
  }

  expandAll() {
    this.isExpanded = !this.isExpanded;
    if (this.isExpanded) {
      this.entidades().forEach(entidad => this.expandedRows[entidad.id_entidad] = true);
    } else {
      this.expandedRows = {};
    }
  }

  getSeverity(status: string) {
    switch (status) {
      case 'Activo':
      case 'En Operación':
        return 'success';
      case 'Baja':
        return 'danger';
      case 'Suspendido':
        return 'warning';
      default:
        return 'info';
    }
  }

  deleteEntidad(entidad: Entidad) {
    this.confirmationService.confirm({
      message: '¿Estás seguro de que quieres eliminar la entidad: ' + entidad.denominacion + '?',
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        // Llama al servicio para eliminar
        this.dataService.deleteEntidad(entidad.id_entidad).subscribe({
          next: () => {
            // Filtra la entidad eliminada del arreglo local
            this.entidades.update(entidades => entidades.filter(val => val.id_entidad !== entidad.id_entidad));
            this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Entidad eliminada', life: 3000 });
          },
          error: (err) => {
            console.error('Error al eliminar entidad:', err);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar la entidad', life: 3000 });
          }
        });
      }
    });
  }

  deleteSelectedEntidades() {
    this.confirmationService.confirm({
      message: '¿Estás seguro de que quieres eliminar las entidades seleccionadas?',
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        const idsToDelete = this.selectedEntidades.map(entidad => entidad.id_entidad);
        
        this.dataService.deleteEntidades(idsToDelete).subscribe({
          next: () => {
            this.entidades.update(entidades => entidades.filter(val => !this.selectedEntidades.includes(val)));
            this.selectedEntidades = [];
            this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Entidades eliminadas', life: 3000 });
          },
          error: (err) => {
            console.error('Error al eliminar entidades seleccionadas:', err);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron eliminar las entidades', life: 3000 });
          }
        });
      }
    });
  }
  
  // Métodos de tu plantilla
  openNew() {
    this.submitted = false;
    this.productDialog = true;
  }
  editProduct(product: any) {
    // Lógica para editar
  }
  deleteProduct(product: any) {
    // Lógica para eliminar
  }
  exportCSV() {
    // Lógica para exportar
  }
  hideDialog() {
    this.productDialog = false;
  }
  saveProduct() {
    this.submitted = true;
    // Lógica para guardar
  }
}