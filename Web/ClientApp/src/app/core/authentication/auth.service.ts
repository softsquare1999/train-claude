import { Injectable } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { KeycloakProfile } from 'keycloak-js';
import { from, Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private keycloak: KeycloakService) {}

  isAuthenticated(): boolean {
    if (environment.skipAuth) return true;
    try { return this.keycloak.isLoggedIn(); } catch { return false; }
  }

  login(): Promise<void> {
    if (environment.skipAuth) return Promise.resolve();
    return this.keycloak.login();
  }

  logout(): Promise<void> {
    if (environment.skipAuth) return Promise.resolve();
    return this.keycloak.logout(window.location.origin);
  }

  getToken(): Observable<string> {
    if (environment.skipAuth) return of('dev-token');
    return from(this.keycloak.getToken());
  }

  getProfile(): Observable<KeycloakProfile> {
    if (environment.skipAuth) return of({ username: 'dev-user' });
    return from(this.keycloak.loadUserProfile());
  }

  getUsername(): string {
    if (environment.skipAuth) return 'Dev User';
    try { return this.keycloak.getUsername() || 'User'; } catch { return 'User'; }
  }

  hasRole(role: string): boolean {
    if (environment.skipAuth) return true;
    try { return this.keycloak.isUserInRole(role); } catch { return false; }
  }
}
