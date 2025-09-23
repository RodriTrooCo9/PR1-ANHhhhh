import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppMenuitem } from './app.menuitem';
import { AuthService } from 'src/app/services/auth.service';
//import { CustomMenuItem } from 'src/app/interfaces/custom.interfaces';
import { CustomMenuItem } from 'src/app/interface/custom-menu-item.interface';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, AppMenuitem, RouterModule],
  template: `
    <ul class="layout-menu">
      <ng-container *ngFor="let item of model; let i = index">
        <li app-menuitem *ngIf="!item.separator" [item]="item" [index]="i" [root]="true"></li>
        <li *ngIf="item.separator" class="menu-separator"></li>
      </ng-container>
    </ul>
  `
})
export class AppMenu implements OnInit, OnDestroy {
  model: CustomMenuItem[] = [];
  private fullModel: CustomMenuItem[] = [];
  private roleSubscription!: Subscription;

  constructor(private authService: AuthService) { }

  ngOnInit() {
    this.fullModel = [
      // Aquí va la estructura de tu menú completa con los roles asignados
      {
        label: 'Home',
        items: [{ label: 'Dashboard', icon: 'pi pi-fw pi-home', routerLink: ['/'] }],
        roles: ['Administrador DBA', 'Operador', 'Usuario', 'Tecnico', 'Legal', 'Desarrollador']
      },
      {
        label: 'Perfil',
        items: [{ label: 'Perfil de Usuario', icon: 'pi pi-fw pi-user', routerLink: ['/uikit/perfil-usuario'] }],
        roles: ['Usuario', 'Tecnico', 'Legal', 'Desarrollador', 'Operador', 'Administrador DBA'],
      },
      { separator: true },
      {
        label: 'Instaladoras',
        icon: 'pi pi-fw pi-cog',
        items: [
          { label: 'Personal', icon: 'pi pi-fw pi-users', routerLink: ['/uikit/personal'], roles: ['Usuario', 'Desarrollador', 'Operador'] },
          { label: 'Curriculum Empresa', icon: 'pi pi-fw pi-car', routerLink: ['/uikit/curriculumEmpresa'], roles: ['Usuario', 'Desarrollador'] },
          { label: 'Solicitud', icon: 'pi pi-fw pi-file', routerLink: ['/uikit/solicitud'], roles: ['Usuario', 'Desarrollador'] }
        ]
      },
      // ... (el resto de tu menú)
      {
        label: 'registros y observaciones',
        icon: 'pi pi-fw pi-book',
        items: [
          { label: 'Formulario de Empresa', icon: 'pi pi-fw pi-building', routerLink: ['/uikit/formempresa'], roles: ['Usuario', 'Tecnico', 'Legal', 'Desarrollador', 'Operador'] },
          { label: 'Formulario de Trabajador', icon: 'pi pi-fw pi-user-plus', routerLink: ['/uikit/formtrabajador'], roles: ['Usuario', 'Tecnico', 'Legal', 'Desarrollador', 'Operador'] },
          { label: 'Listado de Empresas', icon: 'pi pi-fw pi-building', routerLink: ['/uikit/bajaempresa'], roles: ['Tecnico', 'Legal', 'Desarrollador', 'Operador'] },
          { label: 'Baja Personal', icon: 'pi pi-fw pi-user-minus', routerLink: ['/uikit/bajapersonal'], roles: ['Tecnico', 'Legal', 'Desarrollador', 'Operador'] },
          { label: 'Observaciones', icon: 'pi pi-fw pi-eye', routerLink: ['/uikit/observaciones'], roles: ['Usuario', 'Tecnico', 'Legal', 'Desarrollador', 'Operador'] },
          { label: 'Area Legal', icon: 'pi pi-id-card', routerLink: ['/uikit/area-legal'], roles: ['Legal', 'Desarrollador'] },
          { label: 'Area Tecnica', icon: 'pi pi-fw pi-wrench', routerLink: ['/uikit/area-tecnica'], roles: ['Tecnico', 'Desarrollador'] }
        ]
      },
      { separator: true },
      {
        label: 'Gestión de Entidades',
        icon: 'pi pi-fw pi-folder-open',
        items: [
          { label: 'Certificado de Aprobación', icon: 'pi pi-fw pi-file-pdf', routerLink: ['/uikit/generador-pdf'], roles: ['Usuario', 'Desarrollador', 'Operador'] },
          { label: 'Revisión de Formulario', icon: 'pi pi-fw pi-check-circle', routerLink: ['/uikit/revision-formulario'], roles: ['Tecnico', 'Desarrollador'] },
          { label: 'Lista de Empresas', icon: 'pi pi-fw pi-list', routerLink: ['/uikit/listaempresa'], roles: ['Tecnico', 'Legal', 'Desarrollador', 'Operador'] },
          { label: 'Formularios Pendientes', icon: 'pi pi-fw pi-list', routerLink: ['/uikit/forms-pendientes'], roles: ['Tecnico', 'Legal', 'Desarrollador', 'Operador'] },
          { label: 'Renovar Formulario', icon: 'pi pi-fw pi-refresh', routerLink: ['/uikit/renovar-formulario'], roles: ['Usuario', 'Tecnico', 'Legal', 'Desarrollador', 'Operador'] }
        ]
      },
      { separator: true },
      {
        label: 'Pages',
        icon: 'pi pi-fw pi-briefcase',
        routerLink: ['/pages'],
        roles: ['Desarrollador', 'Administrador DBA'],
        items: [
          {
            label: 'Auth',
            icon: 'pi pi-fw pi-user',
            items: [
              { label: 'Login', icon: 'pi pi-fw pi-sign-in', routerLink: ['/auth/login'], roles: ['Desarrollador', 'Administrador DBA'] },
              { label: 'Error', icon: 'pi pi-fw pi-times-circle', routerLink: ['/auth/error'], roles: ['Desarrollador', 'Administrador DBA'] },
              { label: 'Access Denied', icon: 'pi pi-fw pi-lock', routerLink: ['/auth/access'], roles: ['Desarrollador', 'Administrador DBA'] }
            ]
          },
          { label: 'Crud', icon: 'pi pi-fw pi-pencil', routerLink: ['/pages/crud'], roles: ['Desarrollador', 'Administrador DBA'] }
        ]
      },
      { separator: true },
      {
        label: 'Servicios Externos',
        icon: 'pi pi-fw pi-globe',
        items: [
          {
            label: 'ANH',
            icon: 'pi pi-fw pi-building',
            items: [
              { label: 'SIREIDRO', icon: 'pi pi-fw pi-cog', url: 'https://ppa3vrsger02p.anh.gob.bo:9343/H201Y7070D4/Sitio/Persona/wfAutenticacion.aspx' },
              { label: 'SIREI INSTALADORAS', icon: 'pi pi-fw pi-wrench', url: 'https://ppa1vrsatcop.anh.gob.bo:9143/a29992015/Sitio/Persona/wfAutenticacion.aspx' },
              { label: 'TALLERES', icon: 'pi pi-fw pi-car', url: 'https://ppa3vrsger02p.anh.gob.bo:9343/T201C8041R9/' },
              { label: 'TALLERES GLP', icon: 'pi pi-fw pi-gas', url: 'https://ppa3vrsger02p.anh.gob.bo:9343/G201E7081G1/Sitio/Persona/wfAutenticacion.aspx' },
              { label: 'SIREL', icon: 'pi pi-fw pi-user-edit', url: 'https://ppa3vrsger02p.anh.gob.bo:9343/G201D7122D8/Sitio/Persona/wfAutenticacion.aspx' },
              { label: 'PLATAFORMAS DE PAGO', icon: 'pi pi-fw pi-money-bill', url: 'https://ppb01vrspgls01p.anh.gob.bo/' }
            ],
            roles: ['Usuario', 'Tecnico', 'Legal', 'Desarrollador', 'Operador']
          },
          { label: 'SOPORTE TECNICO ', icon: 'pi pi-fw pi-life-ring', items: [{ label: 'servicio tecnico', icon: 'pi pi-fw pi-desktop' }], roles: ['Usuario', 'Tecnico', 'Legal', 'Desarrollador', 'Operador'] },
          { label: 'CONTACTOS', icon: 'pi pi-fw pi-comments', items: [
            { label: 'TELEGRAM', icon: 'pi pi-fw pi-telegram', url: '' },
            { label: 'WHATSAPP', icon: 'pi pi-fw pi-whatsapp', url: '' },
            { label: 'YOUTUBE', icon: 'pi pi-fw pi-youtube', url: '' },
            { label: 'FACEBOOK', icon: 'pi pi-fw pi-facebook', url: '' },
            { label: 'TECNICO', icon: 'pi pi-fw pi-user', url: '' }
          ], roles: ['Usuario', 'Tecnico', 'Legal', 'Desarrollador', 'Operador'] }
        ]
      },
      { separator: true },
      {
        label: 'INTRANET', icon: 'pi pi-fw pi-lock-open',
        items: [
          { label: 'CORREO ELECTRONICO', icon: 'pi pi-fw pi-envelope', url: '' },
          { label: 'SOPORTE', icon: 'pi pi-fw pi-question-circle', url: '' },
          { label: 'SGDE', icon: 'pi pi-fw pi-file-excel', url: '' },
          { label: 'SISTEMA HYDRO ', icon: 'pi pi-fw pi-database', url: '' },
          { label: 'TELEFONO', icon: 'pi pi-fw pi-phone', url: '' }
        ],
        roles: ['Tecnico', 'Legal', 'Desarrollador', 'Usuario', 'Operador']
      }
    ];

    this.roleSubscription = this.authService.userRole$.subscribe(userRole => {
      this.filterMenuByRole(userRole);
    });
  }

  ngOnDestroy() {
    if (this.roleSubscription) {
      this.roleSubscription.unsubscribe();
    }
  }

  private filterMenuByRole(userRole: string | null) {
    this.model = this.filterItems(this.fullModel, userRole);
  }

  private filterItems(items: CustomMenuItem[], userRole: string | null): CustomMenuItem[] {
    if (!items || !userRole) {
      return [];
    }

    return items.filter(item => {
      if (item.separator) {
        return true;
      }

      const hasPermission = item.roles?.includes(userRole);

      if (hasPermission && item.items && item.items.length > 0) {
        item.items = this.filterItems(item.items as CustomMenuItem[], userRole);
      }

      return hasPermission || (item.items && item.items.length > 0);
    });
  }
}