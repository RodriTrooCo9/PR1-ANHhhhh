// src/app/pages/uikit/uikit.routes.ts

import { Menu } from './menu/menu';
/*
    * rutas de la pagina menu direcion de formularios tanto como reincorperacion de datos
    * como de visualizacion de datos, se pueden agregar mas componentes de primeng  
    * para verlos en la pagina de uikit
 */
import {BajaEmpresa} from './listado-empresa/baja-empresa';
import {BajaPersonal} from './baja-personal/baja-personal';
import {FormsEmpresa} from './forms-empresa/forms-empresa';
import {FormsTrabajador} from './forms-trabajador/forms-trabajador';
import {ListaEmpresas} from './lista-empresas/lista-empresas';
//import {RenovacionEmpresa} from './renovacion-empresa/renovacion-empresa';
//import {RenovacionTrabajador} from './renovacion-trabajador/renovacion-trabajador';
import {Observaciones} from './observaciones/observaciones';
import {GeneradorPDF} from './generador-pdf/generador-pdf';
import {RevisiónFormulario } from './revision-formulario/revision-formulario';
import {FormsPendientes } from './forms-pendientes/forms-pendientes';
import {PerfilUsuario} from './perfil-usuario/perfil-usuario';
import {RenovarFormulario } from './renovar-formulario/renovar-formulario';
import { Personal } from '../uikit/personal/personal';
import { CurriculumEmpresa } from './curriculum-empresa/curriculum-empresa';
import { Solicitud } from './solicitud/solicitud';
import { AreaLegal }from "./area-legal/area-legal";
import { AreaTecnica } from './area-tecnica/area-tecnica';
import { Routes } from '@angular/router';

import { authGuard } from '../../guards/auth.guard'; 
import { legalGuard } from '../../guards/legal.guard'; 
import { tecnicoGuard } from '../../guards/tecnico.guard'; 
import { unsavedChangesGuard } from '@/guards/unsaved-changes-guard';


export default [

    /*
        * componentes de la pagina de formularios lista de links de los componentes del menu
    */

    {
        path:'bajaempresa',
        data: {Breadcrumb: 'Baja Empresa'}, 
        component:BajaEmpresa,
        canActivate: [legalGuard, tecnicoGuard] 
    },
    {
        path:'bajapersonal', 
        data: {Breadcrumb: 'Baja Personal'}, 
        component: BajaPersonal,
        canActivate: [legalGuard, tecnicoGuard]

    },
     {
        path:'listaempresa',
        data: {Breadcrumb: 'Lista Empresa'},
        component: ListaEmpresas,
        canActivate: [legalGuard, tecnicoGuard] // Requiere ambos roles
    },
    {
        path:'revision-formulario',
        data: { breadcrumb: 'Revision Formulario' },
        component: RevisiónFormulario,
        canActivate: [tecnicoGuard] // Requiere solo el rol Técnico
    }, 
    {
        path:'forms-pendientes',
        data: { breadcrumb: 'Forms Pendientes' },
        component: FormsPendientes,
        canActivate: [legalGuard, tecnicoGuard] // Requiere ambos roles
    },
    {
        path: 'area-legal',
        data: {Breadcrumb: 'Area Legal'},
        component: AreaLegal,
        canActivate: [legalGuard] // Requiere solo el rol Legal
    },
    {
        path: 'area-tecnica',
        data: {Breadcrumb: 'Area Tecnica'},
        component: AreaTecnica,
        canActivate: [tecnicoGuard] // Requiere solo el rol Técnico
    },
    {
        path:'formempresa', 
        data: {Breadcrumb: 'Form Empresa'}, 
        component: FormsEmpresa,
        canActivate: [unsavedChangesGuard]
    },
    {
        path:'formtrabajador', 
        data: {Breadcrumb: 'Form Trabajador'}, 
        component: FormsTrabajador,
        canActivate: [unsavedChangesGuard]
    },

  //  {path:'renovacionempresa', data: {Breadcrumb: 'Renovacion Empresa'}, component: RenovacionEmpresa},
  // {path:'renovaciontrabajador', data: {Breadcrumb: 'Renovacion Trabajador'}, component: RenovacionTrabajador},
    {path:'observaciones', data: {Breadcrumb: 'Observaciones'}, component: Observaciones},
    {path:'generador-pdf', data: {Breadcrumb: 'GeneradorPDF'}, component: GeneradorPDF},

    {path:'perfil-usuario', data: {Breadcrumb: 'Perfil'},component: PerfilUsuario},
    {path: 'renovar-formulario', data: {Breadcrumb: 'Renovar Formulario'}, component: RenovarFormulario},
    
    /*
        * rutas de los componentes de la pestanña de instaladoras 
     */
    { path: 'personal', data: { breadcrumb: 'Personal' }, component: Personal },
    { path: 'curriculumEmpresa', data: { breadcrumb: 'Curriculum' }, component: CurriculumEmpresa },
    { path: 'solicitud', data: { breadcrumb: 'Solicitud' }, component: Solicitud },
    /*
    paginas rutas de menu y de notfound  
     */
    { path: 'menu', data: { breadcrumb: 'Menu' }, component: Menu }, // no comentar o quitar esta linea, es importante para redireccionar a la pagina de notfound
    { path: '**', redirectTo: '/notfound' } // no comentar o quitar esta linea, es importante para redireccionar a la pagina de notfound


] as Routes;
