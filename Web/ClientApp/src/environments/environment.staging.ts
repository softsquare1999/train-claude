import type { Environment } from './environment.model';

export const environment: Environment = {
  production: false,
  skipAuth: false,
  apiUrl: 'https://api-staging.dad-rental.com',
  reportUrl: 'https://report-staging.dad-rental.com/report',
  keycloak: {
    url: 'https://auth-staging.dad-rental.com',
    realm: 'dad-rental',
    clientId: 'dad-rental-portal'
  }
};
