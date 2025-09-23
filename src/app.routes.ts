// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { AppLayout } from './app/layout/component/app.layout';
import { Dashboard } from './app/pages/dashboard/dashboard';
import { Notfound } from './app/pages/notfound/notfound/notfound';
import { authGuard } from './app/guards/auth.guard';

export const appRoutes: Routes = [
    // 1. Redirige inmediatamente la ruta vacía al login.
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    
    // 2. Define la ruta de login.
    {
        path: 'login',
        loadComponent: () => import('./app/pages/auth/login/login').then(m => m.Login)
    },
    
    // 3. Agrupa todas las rutas protegidas bajo un solo layout.
    // El 'canActivate' se asegura de que solo usuarios autenticados puedan acceder a AppLayout y sus hijos.
    {
        path: '',
        component: AppLayout,
        canActivate: [authGuard],
        children: [
            { path: 'dashboard', component: Dashboard },
            { path: 'uikit', loadChildren: () => import('./app/pages/uikit/uikit.routes') },
            { path: 'pages', loadChildren: () => import('./app/pages/pages.routes') }
        ]
    },
    
    // 4. Define las rutas de autenticación con loadChildren.
    {
        path: 'auth',
        loadChildren: () => import('./app/pages/auth/auth.routes')
    },
    
    // 5. Rutas de error y el wildcard para cualquier otra URL.
    { path: 'notfound', component: Notfound },
    { path: '**', redirectTo: '/notfound' }
];