import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../core/auth.service';
@Component({ selector: 'app-login', standalone: true, imports: [ReactiveFormsModule, RouterLink], template: `
<div class="d-flex align-items-center justify-content-center vh-100">
 <form [formGroup]="f" (ngSubmit)="go()" class="card shadow p-4" style="width:360px">
  <h4 class="mb-1">Vision Grid Academy</h4><p class="text-muted">Sign in to continue</p>
  @if (error) { <div class="alert alert-danger py-2">{{error}}</div> }
  <input class="form-control mb-2" placeholder="Username" formControlName="username">
  <input class="form-control mb-3" type="password" placeholder="Password" formControlName="password">
  <button class="btn btn-primary" [disabled]="f.invalid || loading">{{loading ? 'Signing in...' : 'Login'}}</button>
  <p class="text-center mt-3 mb-0 small">No account? <a routerLink="/register">Register</a></p>
 </form></div>` })
export class LoginComponent {
  error = ''; loading = false;
  f = this.fb.nonNullable.group({ username: ['', Validators.required], password: ['', Validators.required] });
  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}
  go() {
    this.loading = true; this.error = '';
    const { username, password } = this.f.getRawValue();
    this.auth.login(username, password).subscribe({ next: () => this.router.navigate(['/dashboard']),
      error: e => { this.error = e.error?.message || 'Cannot reach server'; this.loading = false; } });
  }
}
