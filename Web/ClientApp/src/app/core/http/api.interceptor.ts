import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { switchMap } from 'rxjs';
import { AuthService } from '@app/core/authentication/auth.service';
import { environment } from '../../../environments/environment';
import { normalizeApiUrl } from '@app/shared/utils/url.util';

const apiBaseUrl = normalizeApiUrl(environment.apiUrl);

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(apiBaseUrl)) return next(req);

  const auth = inject(AuthService);
  return auth.getToken().pipe(
    switchMap((token) => next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }))),
  );
};
