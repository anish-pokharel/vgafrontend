import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth.service';
@Component({ selector: 'app-shell', standalone: true, imports: [RouterOutlet, RouterLink, RouterLinkActive], template: `
<div class="d-flex">
 <nav class="sidebar pt-3">
  <h6 class="px-3 mb-3">VISION GRID ACADEMY</h6>
  @for (m of menu; track m.path) { @if (auth.hasRole(m.roles)) {
   <a [routerLink]="m.path" routerLinkActive="active"><i [class]="'bi me-2 ' + m.icon"></i>{{m.label}}</a> } }
 </nav>
 <div class="flex-grow-1">
  <div class="bg-white border-bottom px-4 py-2 d-flex justify-content-end align-items-center gap-3">
   <span class="text-muted">{{auth.user()?.name}} ({{auth.user()?.role}})</span>
   <button class="btn btn-sm btn-outline-secondary" (click)="logout()">Logout</button>
  </div>
  <div class="p-4"><router-outlet /></div>
 </div>
</div>` })
export class ShellComponent {
  menu = [
    { path: '/dashboard', label: 'Dashboard', icon: 'bi-speedometer2', roles: ['super_admin', 'admin', 'receptionist', 'staff', 'teacher'] },
    { path: '/users', label: 'User Management', icon: 'bi-people', roles: ['super_admin', 'admin'] },
    { path: '/audit-logs', label: 'Audit Logs', icon: 'bi-shield-check', roles: ['super_admin'] },
  ];
  constructor(public auth: AuthService, private router: Router) {}
  logout() { this.auth.logout(); this.router.navigate(['/login']); }
}
