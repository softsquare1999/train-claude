import type { Environment } from './environment.model';

export const environment: Environment = {
  production: true,
  skipAuth: false,
  apiUrl: '/api',
  reportUrl: '/report',
  keycloak: {
    url: 'https://auth.dad-rental.com',
    realm: 'dad-rental',
    clientId: 'dad-rental-portal'
  }
};
