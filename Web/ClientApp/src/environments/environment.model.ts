export interface Environment {
  production: boolean;
  skipAuth: boolean;
  apiUrl: string;
  reportUrl: string;
  keycloak: {
    url: string;
    realm: string;
    clientId: string;
  };
}
