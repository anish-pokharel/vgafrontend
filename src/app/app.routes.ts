import { Routes } from '@angular/router';
import { authGuard, roleGuard } from './core/auth.guard';
export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./pages/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./pages/register.component').then(m => m.RegisterComponent) },
  { path: '', canActivate: [authGuard], loadComponent: () => import('./pages/shell.component').then(m => m.ShellComponent), children: [
    { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
    { path: 'dashboard', loadComponent: () => import('./pages/dashboard.component').then(m => m.DashboardComponent) },
    { path: 'users', canActivate: [roleGuard(['super_admin', 'admin'])], loadComponent: () => import('./pages/users.component').then(m => m.UsersComponent) },
    { path: 'audit-logs', canActivate: [roleGuard(['super_admin'])], loadComponent: () => import('./pages/audit.component').then(m => m.AuditComponent) },
  ]},
  { path: '**', redirectTo: '' },
];
