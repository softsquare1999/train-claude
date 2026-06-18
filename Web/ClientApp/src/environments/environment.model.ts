export interface Environment {
  production: boolean;
  skipAuth: boolean;
  apiUrl: string;
  keycloak: {
    url: string;
    realm: string;
    clientId: string;
  };
}
