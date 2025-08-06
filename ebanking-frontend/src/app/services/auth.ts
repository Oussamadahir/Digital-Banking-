import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuthRequest, AuthResponse, User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8085/auth';
  private currentUserSubject = new BehaviorSubject<AuthResponse | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    // Check if user is already logged in
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    if (token && user) {
      this.currentUserSubject.next(JSON.parse(user));
    }
  }

  login(authRequest: AuthRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, authRequest)
      .pipe(
        tap(response => {
          localStorage.setItem('token', response.token);
          localStorage.setItem('user', JSON.stringify(response));
          this.currentUserSubject.next(response);
        })
      );
  }

  register(user: User): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/register`, user);
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  getCurrentUser(): AuthResponse | null {
    return this.currentUserSubject.value;
  }

  // Role-based authorization methods
  hasRole(role: string): boolean {
    const user = this.getCurrentUser();
    const hasRole = user?.role === role;
    console.log(`Checking role ${role} for user ${user?.username}: ${hasRole}`);
    return hasRole;
  }

  isAdmin(): boolean {
    const isAdmin = this.hasRole('ADMIN');
    console.log(`Is admin check: ${isAdmin}`);
    return isAdmin;
  }

  isUser(): boolean {
    const isUser = this.hasRole('USER');
    console.log(`Is user check: ${isUser}`);
    return isUser;
  }

  canAccessCustomers(): boolean {
    return this.isAdmin() || this.isUser();
  }

  canAccessAccounts(): boolean {
    return this.isAdmin() || this.isUser();
  }

  canAccessOperations(): boolean {
    return this.isAdmin() || this.isUser();
  }

  canCreateAccounts(): boolean {
    return this.isAdmin();
  }

  canDeleteCustomers(): boolean {
    return this.isAdmin();
  }

  canManageUsers(): boolean {
    return this.isAdmin();
  }
}
