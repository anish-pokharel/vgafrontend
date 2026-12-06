import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { API } from '../core/auth.service';
@Component({ selector: 'app-audit', standalone: true, imports: [DatePipe], template: `
<h4 class="mb-3">Audit Logs</h4>
<table class="table table-sm bg-white"><thead><tr><th>Time (Nepal)</th><th>User</th><th>Action</th><th>Module</th><th>IP</th></tr></thead><tbody>
 @for (l of items; track l._id) { <tr><td>{{l.createdAt | date:'medium':'+0545'}}</td><td>{{l.username}}</td><td>{{l.action}}</td><td>{{l.module}}</td><td>{{l.ip}}</td></tr> }
 @empty { <tr><td colspan="5" class="text-center text-muted">No activity yet</td></tr> }</tbody></table>
<div class="d-flex justify-content-between"><span>Total: {{total}}</span><div>
 <button class="btn btn-sm btn-light" [disabled]="page==1" (click)="go(page-1)">Prev</button>
 <button class="btn btn-sm btn-light" [disabled]="page*20>=total" (click)="go(page+1)">Next</button></div></div>` })
export class AuditComponent implements OnInit {
  items: any[] = []; total = 0; page = 1;
  constructor(private http: HttpClient) {}
  ngOnInit() { this.load(); }
  load() { this.http.get<any>(`${API}/audit-logs`, { params: { page: this.page } }).subscribe(r => { this.items = r.items; this.total = r.total; }); }
  go(p: number) { this.page = p; this.load(); }
}
