import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API } from '../core/auth.service';
@Component({ selector: 'app-dashboard', standalone: true, template: `
<h4 class="mb-3">Dashboard</h4>
@if (loading) { <div class="spinner-border"></div> }
@else if (err) { <div class="alert alert-danger">{{err}}</div> }
@else { <div class="row g-3">
  <div class="col-md-4"><div class="card p-3"><small class="text-muted">Total users</small><h2>{{d.totalUsers}}</h2></div></div>
  <div class="col-md-4"><div class="card p-3"><small class="text-muted">Active users</small><h2>{{d.activeUsers}}</h2></div></div>
  @for (r of d.byRole; track r._id) { <div class="col-md-4"><div class="card p-3"><small class="text-muted">{{r._id}}</small><h2>{{r.count}}</h2></div></div> }
 </div>
 <p class="text-muted mt-4">Student, lead, call, attendance and fee widgets are added in later phases.</p> }` })
export class DashboardComponent implements OnInit {
  d: any = {}; loading = true; err = '';
  constructor(private http: HttpClient) {}
  ngOnInit() { this.http.get(`${API}/dashboard/summary`).subscribe({ next: r => { this.d = r; this.loading = false; }, error: e => { this.err = e.error?.message || 'Failed to load'; this.loading = false; } }); }
}
