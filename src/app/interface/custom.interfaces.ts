import { MenuItem } from 'primeng/api';

export interface CustomMenuItem extends MenuItem {
  roles?: string[];
}

export interface Perfil {
  id_perfil: number;
  descripcion: string;
  area: string;
  id_unidad: number;
}