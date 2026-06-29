import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '@env/environment';
import { normalizeApiUrl, joinUrl } from '@app/shared/utils/url.util';
import { ApiResponse } from '@app/shared/models/api-response.model';
import {
  ComboItem,
  DemoMasterApiListRow,
  DemoMasterDetail,
  DemoMasterListParams,
  DemoMasterRow,
  DemoMasterSavePayload,
  PageResult,
  mapDemoMasterRow,
} from '../models/demo-master.model';

const apiPrefix = normalizeApiUrl(environment.apiUrl);

@Injectable({ providedIn: 'root' })
export class DemoMasterService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = joinUrl(apiPrefix, 'Demo01');
  private readonly commonUrl = joinUrl(apiPrefix, 'Common');

  // GET /api/Demo01 — paged list
  list(params: DemoMasterListParams): Observable<PageResult<DemoMasterRow>> {
    return this.http
      .get<ApiResponse<PageResult<DemoMasterApiListRow>>>(this.baseUrl, {
        params: this.toListHttpParams(params),
      })
      .pipe(
        map((res) => {
          const page = res.data;
          const rows = page?.rows ?? [];
          const count = page?.count ?? 0;
          return { count, rows: rows.map(mapDemoMasterRow) };
        }),
      );
  }

  // GET /api/Demo01/{uuid}
  getByUuid(uuid: string): Observable<DemoMasterDetail> {
    return this.http
      .get<ApiResponse<DemoMasterDetail>>(`${this.baseUrl}/${uuid}`)
      .pipe(map((res) => res.data));
  }

  // POST /api/Demo01 (create) or PUT /api/Demo01/{uuid} (update). Returns the record's bigint id.
  save(payload: DemoMasterSavePayload): Observable<number> {
    const request$ =
      payload.mode === 'update' && payload.uuid
        ? this.http.put<ApiResponse<number>>(`${this.baseUrl}/${payload.uuid}`, payload)
        : this.http.post<ApiResponse<number>>(this.baseUrl, payload);
    return request$.pipe(map((res) => res.data));
  }

  // DELETE /api/Demo01/{uuid}
  delete(uuid: string): Observable<void> {
    return this.http
      .delete<ApiResponse<unknown>>(`${this.baseUrl}/${uuid}`)
      .pipe(map(() => void 0));
  }

  combobox(type: string): Observable<ComboItem[]> {
    return this.http
      .get<ApiResponse<ComboItem[]>>(`${this.commonUrl}/combobox-get`, {
        params: new HttpParams().set('type', type),
      })
      .pipe(map((res) => res.data));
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
