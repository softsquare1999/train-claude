import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, delay, map, of, throwError } from 'rxjs';
import { environment } from '@env/environment';
import {
  mockComboboxRequestNo,
  mockDelete,
  mockGetByUuid,
  mockList,
  mockSave,
} from '../demo-master.mock';
import {
  ComboItem,
  DemoMasterApiListRow,
  DemoMasterDetail,
  DemoMasterListParams,
  DemoMasterRow,
  DemoMasterSavePayload,
  PageResult,
  mapDemoMasterRow,
} from '../demo-master.interface';

/** Set false when connecting to real API again. */
const USE_MOCK = true;

@Injectable({ providedIn: 'root' })
export class DemoMasterService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/api/Demo01`;
  private readonly commonUrl = `${environment.apiUrl}/api/Common`;

  list(params: DemoMasterListParams): Observable<PageResult<DemoMasterRow>> {
    if (USE_MOCK) {
      return of(mockList(params)).pipe(
        delay(300),
        map((res) => ({
          count: res.count,
          rows: res.rows.map(mapDemoMasterRow),
        })),
      );
    }

    // return this.http
    //   .get<PageResult<DemoMasterApiListRow>>(`${this.baseUrl}/find-demo-tmp-get`, {
    //     params: this.toListHttpParams(params),
    //   })
    //   .pipe(
    //     map((res) => ({
    //       count: res.count,
    //       rows: res.rows.map(mapDemoMasterRow),
    //     })),
    //   );
    return of({ rows: [], count: 0 });
  }

  getByUuid(uuid: string): Observable<DemoMasterDetail> {
    if (USE_MOCK) {
      const detail = mockGetByUuid(uuid);
      if (!detail) return throwError(() => new Error('Not found'));
      return of(detail).pipe(delay(200));
    }

    // return this.http.get<DemoMasterDetail>(`${this.baseUrl}/find-demo-tmp-by-id-get`, {
    //   params: new HttpParams().set('uuid', uuid),
    // });
    return throwError(() => new Error('Not found'));
  }

  save(payload: DemoMasterSavePayload): Observable<string> {
    if (USE_MOCK) {
      return of(mockSave(payload)).pipe(delay(400));
    }

    // return this.http.post<string>(`${this.baseUrl}/save`, payload);
    return of(crypto.randomUUID()).pipe(delay(400));
  }

  delete(uuid: string): Observable<void> {
    if (USE_MOCK) {
      mockDelete(uuid);
      return of(void 0).pipe(delay(300));
    }

    // return this.http.delete<void>(`${this.baseUrl}/delete-demo-tmp-by-id-get`, {
    //   params: new HttpParams().set('uuid', uuid),
    // });
    return of(void 0);
  }

  combobox(type: string): Observable<ComboItem[]> {
    if (USE_MOCK) {
      if (type === 'requestno') return of(mockComboboxRequestNo()).pipe(delay(150));
      if (type === 'active') {
        return of([
          { value: true, text: 'ใช้งาน' },
          { value: false, text: 'ปิดใช้งาน' },
        ]).pipe(delay(150));
      }
      return of([]).pipe(delay(150));
    }

    // return this.http.get<ComboItem[]>(`${this.commonUrl}/combobox-get`, {
    //   params: new HttpParams().set('type', type),
    // });
    return of([]);
  }

  private toListHttpParams(p: DemoMasterListParams): HttpParams {
    let params = new HttpParams().set('page', p.page).set('size', p.size);
    if (p.sort) params = params.set('sort', p.sort);
    if (p.serviceType) params = params.set('serviceType', p.serviceType);
    if (p.requestNo) params = params.set('requestNo', p.requestNo);
    if (p.requestDate) params = params.set('requestDate', p.requestDate);
    if (p.refRequestNo) params = params.set('refRequestNo', p.refRequestNo);
    if (p.requestStatus) params = params.set('requestStatus', p.requestStatus);
    if (p.refNo !== null && p.refNo !== undefined) params = params.set('refNo', p.refNo);
    return params;
  }
}
