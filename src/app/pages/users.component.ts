import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { API, AuthService, User } from '../core/auth.service';
@Component({ selector: 'app-users', standalone: true, imports: [ReactiveFormsModule], template: `
<div class="d-flex justify-content-between mb-3"><h4>User Management</h4>
 <input class="form-control w-25" placeholder="Search..." (input)="search($any($event.target).value)"></div>
@if (msg) { <div class="alert" [class.alert-success]="ok" [class.alert-danger]="!ok">{{msg}}</div> }
<form [formGroup]="f" (ngSubmit)="add()" class="card p-3 mb-3"><div class="row g-2">
 <div class="col-md-3"><input class="form-control" placeholder="Full name" formControlName="name"></div>
 <div class="col-md-2"><input class="form-control" placeholder="Username" formControlName="username"></div>
 <div class="col-md-2"><input class="form-control" type="password" placeholder="Password (8+)" formControlName="password"></div>
 <div class="col-md-3"><select class="form-select" formControlName="role">
  @for (r of roles; track r) { <option [value]="r">{{r}}</option> }</select></div>
 <div class="col-md-2"><button class="btn btn-primary w-100" [disabled]="f.invalid">Add user</button></div></div></form>
<table class="table table-hover bg-white"><thead><tr><th>Name</th><th>Username</th><th>Role</th><th>Status</th><th></th></tr></thead><tbody>
 @for (u of items; track u._id) { <tr><td>{{u.name}}</td><td>{{u.username}}</td><td>{{u.role}}</td>
  <td><span class="badge" [class.bg-success]="u.isActive" [class.bg-secondary]="!u.isActive">{{u.isActive ? 'Active' : 'Inactive'}}</span></td>
  <td class="text-end"><button class="btn btn-sm btn-outline-warning me-1" (click)="toggle(u)">{{u.isActive ? 'Disable' : 'Enable'}}</button>
  @if (auth.hasRole(['super_admin'])) { <button class="btn btn-sm btn-outline-danger" (click)="del(u)">Delete</button> }</td></tr> }
 @empty { <tr><td colspan="5" class="text-center text-muted">No users found</td></tr> }
</tbody></table>
<div class="d-flex justify-content-between"><span>Total: {{total}}</span><div>
 <button class="btn btn-sm btn-light" [disabled]="page==1" (click)="go(page-1)">Prev</button>
 <button class="btn btn-sm btn-light" [disabled]="page*10>=total" (click)="go(page+1)">Next</button></div></div>` })
export class UsersComponent implements OnInit {
  items: User[] = []; total = 0; page = 1; q = ''; msg = ''; ok = true;
  roles = ['admin', 'receptionist', 'staff', 'teacher', 'super_admin'];
  f = this.fb.nonNullable.group({ name: ['', Validators.required], username: ['', [Validators.required, Validators.minLength(3)]], password: ['', [Validators.required, Validators.minLength(8)]], role: ['staff'] });
  constructor(private http: HttpClient, private fb: FormBuilder, public auth: AuthService) {}
  ngOnInit() { this.load(); }
  load() { this.http.get<any>(`${API}/users`, { params: { page: this.page, limit: 10, search: this.q } }).subscribe(r => { this.items = r.items; this.total = r.total; }); }
  search(v: string) { this.q = v; this.page = 1; this.load(); }
  go(p: number) { this.page = p; this.load(); }
  note(m: string, ok = true) { this.msg = m; this.ok = ok; setTimeout(() => this.msg = '', 3500); }
  add() { this.http.post(`${API}/users`, this.f.getRawValue()).subscribe({ next: () => { this.note('User created'); this.f.reset({ role: 'staff' }); this.load(); }, error: e => this.note(e.error?.message || 'Failed', false) }); }
  toggle(u: User) { this.http.put(`${API}/users/${u._id}`, { isActive: !u.isActive }).subscribe({ next: () => this.load(), error: e => this.note(e.error?.message || 'Failed', false) }); }
  del(u: User) { if (confirm(`Deactivate ${u.name}?`)) this.http.delete(`${API}/users/${u._id}`).subscribe({ next: () => { this.note('User deactivated'); this.load(); }, error: e => this.note(e.error?.message || 'Failed', false) }); }
}
