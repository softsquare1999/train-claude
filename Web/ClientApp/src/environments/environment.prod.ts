import type { Environment } from './environment.model';

export const environment: Environment = {
  production: true,
  skipAuth: false,
  apiUrl: '/api',
  keycloak: {
    url: 'https://auth.dad-rental.com',
    realm: 'dad-rental',
    clientId: 'dad-rental-portal'
  }
};
