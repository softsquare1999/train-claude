import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { KeycloakService } from 'keycloak-angular';
import { environment } from '../../../environments/environment';

export const authGuard: CanActivateFn = async (route, state) => {
  if (environment.skipAuth) return true;

  const keycloak = inject(KeycloakService);
  const router   = inject(Router);

  const isLoggedIn = await keycloak.isLoggedIn();
  if (isLoggedIn) {
    const requiredRoles: string[] = route.data?.['roles'] ?? [];
    if (requiredRoles.length === 0) return true;
    if (requiredRoles.every(r => keycloak.isUserInRole(r))) return true;
    router.navigate(['/forbidden']);
    return false;
  }

  await keycloak.login({ redirectUri: window.location.origin + state.url });
  return false;
};
