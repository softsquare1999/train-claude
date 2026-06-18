import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { Observable, forkJoin } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class MessageService {
  constructor(
    private readonly toastr: ToastrService,
    private readonly translate: TranslateService,
  ) {}

  private arrayToObject(array: string[] = []): Record<string, string> {
    try {
      return array.reduce(
        (obj, item, index) => Object.assign(obj, { [index]: item }),
        {} as Record<string, string>,
      );
    } catch (error) {
      console.error('MessageService.arrayToObject failed', error);
      throw error;
    }
  }

  translatedParams(params: string[] = []): Observable<Record<string, string>> {
    try {
      return forkJoin(params.map((item) => this.translate.get(item))).pipe(
        map((translated) => this.arrayToObject(translated)),
      );
    } catch (error) {
      console.error('MessageService.translatedParams failed', error);
      throw error;
    }
  }

  translatedMessage(message: string, params: string[] | null = null): Observable<string> {
    try {
      return params?.length
        ? this.translatedParams(params).pipe(
            switchMap((translated) => this.translate.get(message, translated)),
          )
        : this.translate.get(message);
    } catch (error) {
      console.error('MessageService.translatedMessage failed', error);
      throw error;
    }
  }

  warning(message: string, params: string[] | null = null): void {
    try {
      this.translatedMessage(message, params).subscribe((translated) =>
        this.toastr.warning(translated, 'Warning', { timeOut: 3000, extendedTimeOut: 5000 }),
      );
    } catch (error) {
      console.error('MessageService.warning failed', error);
    }
  }
}
