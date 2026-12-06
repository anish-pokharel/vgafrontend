import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { API } from '../core/auth.service';

@Component({ selector: 'app-register', standalone: true, imports: [ReactiveFormsModule, RouterLink], template: `
<div class="d-flex align-items-center justify-content-center min-vh-100 py-4">
 <form [formGroup]="f" (ngSubmit)="submit()" class="card shadow p-4" style="width:400px">
  <h4 class="mb-1">Create account</h4><p class="text-muted">Vision Grid Academy</p>
  @if (success) { <div class="alert alert-success">{{success}}</div> }
  @if (error) { <div class="alert alert-danger py-2">{{error}}</div> }
  @if (!success) {
   <label class="form-label small mb-0">Full name</label>
   <input class="form-control mb-2" formControlName="name" [class.is-invalid]="bad('name')">
   <label class="form-label small mb-0">Username</label>
   <input class="form-control mb-2" formControlName="username" [class.is-invalid]="bad('username')">
   @if (bad('username')) { <div class="text-danger small mb-2">3+ characters: letters, numbers, . or _</div> }
   <label class="form-label small mb-0">Email (optional)</label>
   <input class="form-control mb-2" type="email" formControlName="email" [class.is-invalid]="bad('email')">
   <label class="form-label small mb-0">Password</label>
   <input class="form-control mb-2" type="password" formControlName="password" [class.is-invalid]="bad('password')">
   @if (bad('password')) { <div class="text-danger small mb-2">At least 8 characters</div> }
   <label class="form-label small mb-0">Confirm password</label>
   <input class="form-control mb-3" type="password" formControlName="confirm" [class.is-invalid]="f.hasError('mismatch') && f.controls.confirm.touched">
   @if (f.hasError('mismatch') && f.controls.confirm.touched) { <div class="text-danger small mb-2">Passwords do not match</div> }
   <button class="btn btn-primary" [disabled]="f.invalid || loading">{{loading ? 'Submitting...' : 'Register'}}</button>
  }
  <p class="text-center mt-3 mb-0 small">Already registered? <a routerLink="/login">Login</a></p>
 </form></div>` })
export class RegisterComponent {
  loading = false; error = ''; success = '';
  f = this.fb.nonNullable.group({
    name: ['', Validators.required],
    username: ['', [Validators.required, Validators.minLength(3), Validators.pattern(/^[a-zA-Z0-9_.]+$/)]],
    email: ['', Validators.email],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirm: ['', Validators.required],
  }, { validators: (g: AbstractControl) => g.get('password')?.value === g.get('confirm')?.value ? null : { mismatch: true } });
  constructor(private fb: FormBuilder, private http: HttpClient) {}
  bad(c: 'name' | 'username' | 'email' | 'password') { const x = this.f.controls[c]; return x.invalid && x.touched; }
  submit() {
    this.loading = true; this.error = '';
    const { confirm, ...body } = this.f.getRawValue();
    this.http.post<{ message: string }>(`${API}/auth/register`, body).subscribe({
      next: r => { this.success = r.message; this.loading = false; },
      error: e => { this.error = e.error?.errors?.[0]?.msg || e.error?.message || 'Cannot reach server'; this.loading = false; },
    });
  }
}
