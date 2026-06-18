import type { Environment } from './environment.model';

export const environment: Environment = {
  production: false,
  skipAuth: true,
  apiUrl: 'http://localhost:5000',
  keycloak: {
    url: 'http://localhost:8080',
    realm: 'dad-rental',
    clientId: 'dad-rental-portal'
  }
};
