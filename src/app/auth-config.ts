import { PublicClientApplication } from '@azure/msal-browser';

export const msalInstance = new PublicClientApplication({
  auth: {
    clientId: '[CLIENT_ID]',
    authority: 'https://login.microsoftonline.com/[TENANT_ID]/v2.0',
    redirectUri: 'http://localhost:4200'
  }
});