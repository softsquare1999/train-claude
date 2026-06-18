import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { combineLatest, first, from, switchMap } from 'rxjs';
import { CompanyService } from '@app/core/authentication/company.service';
import { I18nService } from '@app/core/i18n.service';

function isMatchingReportRequest(requestUrl: string): boolean {
  try {
    return requestUrl.includes('/report/exportReport');
  } catch (error) {
    console.error('headerInterceptor.isMatchingReportRequest failed', error);
    return false;
  }
}

export const headerInterceptor: HttpInterceptorFn = (req, next) => {
  try {
    if (!isMatchingReportRequest(req.url)) {
      return next(req);
    }

    const i18n = inject(I18nService);
    const companyService = inject(CompanyService);
    const keycloak = inject(KeycloakService);

    return combineLatest([
      companyService.company.pipe(first((company) => company !== null)),
      from(keycloak.getToken()),
    ]).pipe(
      switchMap(([company, token]) => {
        const headers: Record<string, string> = {
          language: i18n.language || i18n.defaultLanguage,
          Authorization: `Bearer ${token}`,
        };
        if (company?.value) {
          headers['company'] = company.value;
        }
        return next(req.clone({ setHeaders: headers }));
      }),
    );
  } catch (error) {
    console.error('headerInterceptor failed', error);
    throw error;
  }
};
