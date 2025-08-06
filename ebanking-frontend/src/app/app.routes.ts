import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './services/auth';
import { Router } from '@angular/router';

// Auth guard function
const authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  if (authService.isAuthenticated()) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./components/auth/login/login').then(m => m.Login) },
  { path: 'register', loadComponent: () => import('./components/auth/register/register').then(m => m.Register) },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./components/dashboard/dashboard').then(m => m.Dashboard),
    canActivate: [authGuard]
  },
  { 
    path: 'customers', 
    loadComponent: () => import('./components/customers/customers').then(m => m.Customers),
    canActivate: [authGuard]
  },
  { 
    path: 'accounts', 
    loadComponent: () => import('./components/accounts/accounts').then(m => m.Accounts),
    canActivate: [authGuard]
  },
  { 
    path: 'operations', 
    loadComponent: () => import('./components/operations/operations').then(m => m.Operations),
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: '/dashboard' }
];
