import { KeycloakService } from 'keycloak-angular';
import { environment } from '../../../environments/environment';

export function keycloakInitFactory(keycloak: KeycloakService) {
  return () => {
    if (environment.skipAuth) return Promise.resolve();
    return keycloak.init({
      config: {
        url: environment.keycloak.url,
        realm: environment.keycloak.realm,
        clientId: environment.keycloak.clientId,
      },
      initOptions: {
        onLoad: 'check-sso',
        silentCheckSsoRedirectUri: window.location.origin + '/assets/silent-check-sso.html',
        checkLoginIframe: false,
      },
      enableBearerInterceptor: true,
      bearerExcludedUrls: ['/assets'],
      loadUserProfileAtStartUp: true,
    });
  };
}
