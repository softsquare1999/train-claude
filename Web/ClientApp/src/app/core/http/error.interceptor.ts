import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AlertService } from '@app/shared/services/alert.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const alert = inject(AlertService);
  return next(req).pipe(
    catchError(error => {
      alert.error('ข้อผิดพลาด', error?.error?.message ?? error?.message ?? 'เกิดข้อผิดพลาด');
      return throwError(() => error);
    })
  );
};
