import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '@env/environment';
import { normalizeApiUrl, joinUrl } from '@app/shared/utils/url.util';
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

  list(params: DemoMasterListParams): Observable<PageResult<DemoMasterRow>> {
    return this.http
      .get<PageResult<DemoMasterApiListRow>>(`${this.baseUrl}/find-demo-tmp-get`, {
        params: this.toListHttpParams(params),
      })
      .pipe(
        map((res) => {
          const raw = res as PageResult<DemoMasterApiListRow> & {
            Rows?: DemoMasterApiListRow[];
            Count?: number;
          };
          const rows = raw.rows ?? raw.Rows ?? [];
          const count = raw.count ?? raw.Count ?? 0;
          return {
            count,
            rows: rows.map(mapDemoMasterRow),
          };
        }),
      );
  }

  getByUuid(uuid: string): Observable<DemoMasterDetail> {
    return this.http.get<DemoMasterDetail>(`${this.baseUrl}/find-demo-tmp-by-id-get`, {
      params: new HttpParams().set('uuid', uuid),
    });
  }

  save(payload: DemoMasterSavePayload): Observable<string> {
    return this.http.post<string>(`${this.baseUrl}/save`, payload);
  }

  delete(uuid: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/delete-demo-tmp-by-id-get`, {
      params: new HttpParams().set('uuid', uuid),
    });
  }

  combobox(type: string): Observable<ComboItem[]> {
    return this.http.get<ComboItem[]>(`${this.commonUrl}/combobox-get`, {
      params: new HttpParams().set('type', type),
    });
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
