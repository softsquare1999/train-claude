import { Injectable } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { KeycloakProfile } from 'keycloak-js';
import { from, Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '@env/environment';

export type ReportUser = {
  profile: {
    preferred_username: string;
  };
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private readonly keycloak: KeycloakService) {}

  isAuthenticated(): boolean {
    try {
      if (environment.skipAuth) return true;
      return this.keycloak.isLoggedIn();
    } catch (error) {
      console.error('AuthService.isAuthenticated failed', error);
      return false;
    }
  }

  login(): Promise<void> {
    try {
      if (environment.skipAuth) return Promise.resolve();
      return this.keycloak.login();
    } catch (error) {
      console.error('AuthService.login failed', error);
      throw error;
    }
  }

  logout(): Promise<void> {
    try {
      if (environment.skipAuth) return Promise.resolve();
      return this.keycloak.logout(window.location.origin);
    } catch (error) {
      console.error('AuthService.logout failed', error);
      throw error;
    }
  }

  getToken(): Observable<string> {
    try {
      if (environment.skipAuth) return of('dev-token');
      return from(this.keycloak.getToken());
    } catch (error) {
      console.error('AuthService.getToken failed', error);
      throw error;
    }
  }

  getProfile(): Observable<KeycloakProfile> {
    try {
      if (environment.skipAuth) return of({ username: 'dev-user' });
      return from(this.keycloak.loadUserProfile());
    } catch (error) {
      console.error('AuthService.getProfile failed', error);
      throw error;
    }
  }

  getUser(): Observable<ReportUser> {
    try {
      return this.getProfile().pipe(
        map((profile) => ({
          profile: {
            preferred_username: profile.username ?? this.getUsername(),
          },
        })),
      );
    } catch (error) {
      console.error('AuthService.getUser failed', error);
      throw error;
    }
  }

  getUsername(): string {
    try {
      if (environment.skipAuth) return 'Dev User';
      return this.keycloak.getUsername() || 'User';
    } catch (error) {
      console.error('AuthService.getUsername failed', error);
      return 'User';
    }
  }

  hasRole(role: string): boolean {
    try {
      if (environment.skipAuth) return true;
      return this.keycloak.isUserInRole(role);
    } catch (error) {
      console.error('AuthService.hasRole failed', error);
      return false;
    }
  }
}
