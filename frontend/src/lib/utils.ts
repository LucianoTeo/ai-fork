import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isBrowser() {
  return typeof window !== 'undefined';
}

export function getAuthToken(): string | null {
  if (!isBrowser()) return null;
  return localStorage.getItem('auth_token');
}

export function setAuthToken(token: string): void {
  if (!isBrowser()) return;
  localStorage.setItem('auth_token', token);
}

export function removeAuthToken(): void {
  if (!isBrowser()) return;
  localStorage.removeItem('auth_token');
  localStorage.removeItem('user');
}

export function redirectToSignIn(): void {
  if (!isBrowser()) return;
  window.location.href = '/signin';
} 

// New function to get dashboard route based on role name
export function getDashboardRoute(roleName: string): string {
  switch (roleName.toLowerCase()) {
    case 'admin':
      return '/dashboard';
    case 'seller':
      return '/seller';
    case 'broker':
      return '/broker'; // You can create this later
    case 'client':
      return '/client'; // You can create this later
    default:
      return '/dashboard'; // Default fallback
  }
} 