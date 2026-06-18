import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { MessageService } from 'primeng/api';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const messageService = inject(MessageService);
  return next(req).pipe(
    catchError(error => {
      messageService.add({
        severity: 'error',
        summary: 'ข้อผิดพลาด',
        detail: error?.error?.message ?? error?.message ?? 'เกิดข้อผิดพลาด',
        life: 5000,
      });
      return throwError(() => error);
    })
  );
};
