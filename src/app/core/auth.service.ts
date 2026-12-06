import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
export const API = 'http://localhost:5001/api';
export interface User { _id: string; name: string; username: string; role: string; isActive: boolean; email?: string; }
@Injectable({ providedIn: 'root' })
export class AuthService {
  user = signal<User | null>(JSON.parse(localStorage.getItem('vg_user') || 'null'));
  constructor(private http: HttpClient) {}
  get token() { return localStorage.getItem('vg_token'); }
  login(username: string, password: string) {
    return this.http.post<{ token: string; user: User }>(`${API}/auth/login`, { username, password }).pipe(tap(r => {
      localStorage.setItem('vg_token', r.token); localStorage.setItem('vg_user', JSON.stringify(r.user)); this.user.set(r.user);
    }));
  }
  logout() { localStorage.removeItem('vg_token'); localStorage.removeItem('vg_user'); this.user.set(null); }
  hasRole(roles: string[]) { const u = this.user(); return !!u && roles.includes(u.role); }
}
