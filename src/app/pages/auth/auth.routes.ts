// src/app/pages/auth/auth.routes.ts
import { Routes } from '@angular/router';
import { Access } from './access/access'; // Asegúrate de que estas rutas de componentes sean correctas
import { Login } from './login/login';   // Aquí está tu componente de Login
import { Error } from './error/error';   // Asegúrate de que estas rutas de componentes sean correctas

export default [
    { path: 'login', component: Login },
    { path: 'access', component: Access },
    { path: 'error', component: Error },
  
] as Routes;