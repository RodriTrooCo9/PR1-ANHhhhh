// app/layout/component/app.menu.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AppMenuitem } from './app.menuitem';
import { AuthService } from 'src/app/services/auth.service'; // Asegúrate de la ruta correcta

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule],
    template: `<ul class="layout-menu">
        <ng-container *ngFor="let item of model; let i = index">
            <li app-menuitem *ngIf="!item.separator" [item]="item" [index]="i" [root]="true"></li>
            <li *ngIf="item.separator" class="menu-separator"></li>
        </ng-container>
    </ul> `
})
export class AppMenu implements OnInit {
    model: MenuItem[] = [];
    originalModel: MenuItem[] = []; // Guarda el modelo original para no perderlo

    constructor(private authService: AuthService) { }

    ngOnInit() {
        // Define la estructura completa del menú
        this.originalModel = [
            {
                label: 'Home',
                items: [{ label: 'Dashboard', icon: 'pi pi-fw pi-home', routerLink: ['/'] }]
            },
            {
                label: 'Perfil',
                items: [{ label: 'Perfil de Usuario', icon: 'pi pi-fw pi-user', routerLink: ['/uikit/perfil-usuario'] }],
                roles: ['Usuario', 'Tecnico', 'Legal', 'Desarrollador'],
            },
            { separator: true },
            {
                label: 'Instaladoras',
                icon: 'pi pi-fw pi-cog',
                items: [
                    { label: 'Personal', icon: 'pi pi-fw pi-users', routerLink: ['/uikit/personal'], roles: ['Usuario', 'Desarrollador', 'Operador '] },
                    { label: 'Curriculum Empresa', icon: 'pi pi-fw pi-car', routerLink: ['/uikit/curriculumEmpresa'], roles: ['Usuario', 'Desarrollador'] },
                    { label: 'Solicitud', icon: 'pi pi-fw pi-file', routerLink: ['/uikit/solicitud'], roles: ['Usuario', 'Desarrollador'] },
                ]
            },
            { separator: true },
            {
                label: 'registros y observaciones',
                icon: 'pi pi-fw pi-book',
                items: [
                    { label: 'Formulario de Empresa', icon: 'pi pi-fw pi-building', routerLink: ['/uikit/formempresa'], roles: ['Usuario', 'Tecnico', 'Legal', 'Desarrollador'] },
                    { label: 'Formulario de Trabajador', icon: 'pi pi-fw pi-user-plus', routerLink: ['/uikit/formtrabajador'], roles: ['Usuario', 'Tecnico', 'Legal', 'Desarrollador'] },
                    { label: 'Listado de Empresas', icon: 'pi pi-fw pi-building', routerLink: ['/uikit/bajaempresa'], roles: ['Tecnico', 'Legal', 'Desarrollador'] },
                    { label: 'Baja Personal', icon: 'pi pi-fw pi-user-minus', routerLink: ['/uikit/bajapersonal'], roles: ['Tecnico', 'Legal', 'Desarrollador'] },
                    { label: 'Observaciones', icon: 'pi pi-fw pi-eye', routerLink: ['/uikit/observaciones'], roles: ['Usuario', 'Tecnico', 'Legal', 'Desarrollador'] },
                    { label: 'Area Legal', icon: 'pi pi-id-card', routerLink: ['/uikit/area-legal'], roles: ['Legal', 'Desarrollador'] },
                    { label: 'Area Tecnica', icon: 'pi pi-fw pi-wrench', routerLink: ['/uikit/area-tecnica'], roles: ['Tecnico', 'Desarrollador'] }
                ]
            },
            { separator: true },
            {
                label: 'Gestión de Entidades',
                icon: 'pi pi-fw pi-folder-open',
                items: [
                    { label: 'Certificado de Aprobación', icon: 'pi pi-fw pi-file-pdf', routerLink: ['/uikit/generador-pdf'], roles: ['Usuario', 'Desarrollador'] },
                    { label: 'Revisión de Formulario', icon: 'pi pi-fw pi-check-circle', routerLink: ['/uikit/revision-formulario'], roles: ['Tecnico', 'Desarrollador'] },
                    { label: 'Lista de Empresas', icon: 'pi pi-fw pi-list', routerLink: ['/uikit/listaempresa'], roles: ['Tecnico', 'Legal', 'Desarrollador'] },
                    { label: 'Formularios Pendientes', icon: 'pi pi-fw pi-list', routerLink: ['/uikit/forms-pendientes'], roles: ['Tecnico', 'Legal', 'Desarrollador'] },
                    { label: 'Renovar Formulario', icon: 'pi pi-fw pi-refresh', routerLink: ['/uikit/renovar-formulario'], roles: ['Usuario', 'Tecnico', 'Legal', 'Desarrollador'] },
                ],
            },
            { separator: true },
            {
                label: 'Pages',
                icon: 'pi pi-fw pi-briefcase',
                routerLink: ['/pages'],
                roles: ['Desarrollador'],
                items: [
                    {
                        label: 'Auth', icon: 'pi pi-fw pi-user',
                        items: [
                            { label: 'Login', icon: 'pi pi-fw pi-sign-in', routerLink: ['/auth/login'], roles: ['Desarrollador'] },
                            { label: 'Error', icon: 'pi pi-fw pi-times-circle', routerLink: ['/auth/error'], roles: ['Desarrollador'] },
                            { label: 'Access Denied', icon: 'pi pi-fw pi-lock', routerLink: ['/auth/access'], roles: ['Desarrollador'] }
                        ]
                    },
                    { label: 'Crud', icon: 'pi pi-fw pi-pencil', routerLink: ['/pages/crud'], roles: ['Desarrollador'] }
                ]
            },
            { separator: true },
            {
                label: 'Servicios Externos', icon: 'pi pi-fw pi-globe',
                items: [
                    { label: 'ANH', icon: 'pi pi-fw pi-building', items: [
                        { label: 'SIREIDRO', icon: 'pi pi-fw pi-cog', url: 'https://ppa3vrsger02p.anh.gob.bo:9343/H201Y7070D4/Sitio/Persona/wfAutenticacion.aspx' },
                        { label: 'SIREI INSTALADORAS', icon: 'pi pi-fw pi-wrench', url: 'https://ppa1vrsatcop.anh.gob.bo:9143/a29992015/Sitio/Persona/wfAutenticacion.aspx' },
                        { label: 'TALLERES', icon: 'pi pi-fw pi-car', url: 'https://ppa3vrsger02p.anh.gob.bo:9343/T201C8041R9/' },
                        { label: 'TALLERES GLP', icon: 'pi pi-fw pi-gas', url: 'https://ppa3vrsger02p.anh.gob.bo:9343/G201E7081G1/Sitio/Persona/wfAutenticacion.aspx' },
                        { label: 'SIREL', icon: 'pi pi-fw pi-user-edit', url: 'https://ppa3vrsger02p.anh.gob.bo:9343/G201D7122D8/Sitio/Persona/wfAutenticacion.aspx' },
                        { label: 'PLATAFORMAS DE PAGO', icon: 'pi pi-fw pi-money-bill', url: 'https://ppb01vrspgls01p.anh.gob.bo/' },
                    ], roles: ['Usuario', 'Tecnico', 'Legal', 'Desarrollador'] },
                    { label: 'SOPORTE TECNICO ', icon: 'pi pi-fw pi-life-ring', items: [{ label: 'servicio tecnico', icon: 'pi pi-fw pi-desktop' }], roles: ['Usuario', 'Tecnico', 'Legal', 'Desarrollador'] },
                    { label: 'CONTACTOS', icon: 'pi pi-fw pi-comments', items: [
                        { label: 'TELEGRAM', icon: 'pi pi-fw pi-telegram', url: '' },
                        { label: 'WHATSAPP', icon: 'pi pi-fw pi-whatsapp', url: '' },
                        { label: 'YOUTUBE', icon: 'pi pi-fw pi-youtube', url: '' },
                        { label: 'FACEBOOK', icon: 'pi pi-fw pi-facebook', url: '' },
                        { label: 'TECNICO', icon: 'pi pi-fw pi-user', url: '' },
                    ], roles: ['Usuario', 'Tecnico', 'Legal', 'Desarrollador'] }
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
                ], roles: ['Tecnico', 'Legal', 'Desarrollador', 'Usuario']
            },
        ];
        
        this.filterMenuByRole();
    }

    private filterMenuByRole() {
        const userRole = this.authService.getCurrentUserRole();
        this.model = this.filterItems(this.originalModel, userRole);
    }

    private filterItems(items: MenuItem[], userRole: string | null): MenuItem[] {
        if (!items || !userRole) {
            return [];
        }

        return items.filter(item => {
            // Si no tiene roles definidos, el ítem se muestra (ej. separadores, items sin restricción)
            if (!item.roles) {
                return true;
            }
            // Verifica si el rol del usuario está incluido en los roles permitidos
            const hasPermission = item.roles.includes(userRole);

            // Si el ítem tiene sub-ítems, los filtra recursivamente
            if (hasPermission && item.items && item.items.length > 0) {
                item.items = this.filterItems(item.items, userRole);
            }

            // Devuelve true solo si el usuario tiene permiso para este ítem o si tiene sub-ítems
            return hasPermission || (item.items && item.items.length > 0);
        });
    }
}