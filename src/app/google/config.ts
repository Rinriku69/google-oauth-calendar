import { isDevMode } from '@angular/core';
import { OauthConfiguration } from './types/services';
import { environment } from '../../environments/environment.development';

export const googleOauthConfig: OauthConfiguration = {
  id: environment.googleClientId,
  secret: environment.googleSecret,
  tokenUrl: 'https://oauth2.googleapis.com/token',
  authorizationUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
  redirectUri: isDevMode()
    ? 'http://localhost:4200/google/authorization'
    : 'https://camt-mmit.github.io/2025-02-954447-001-lab-11-asynchronous-http-requesting-Rinriku69/google/authorization',
};
