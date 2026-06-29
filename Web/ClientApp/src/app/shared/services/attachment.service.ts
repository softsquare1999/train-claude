import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '@env/environment';
import { normalizeApiUrl, joinUrl } from '@app/shared/utils/url.util';
import { ApiResponse } from '@app/shared/models/api-response.model';

const apiPrefix = normalizeApiUrl(environment.apiUrl);

export interface AttachmentDto {
  id: number;
  originalFileName: string;
  contentType: string;
  fileSize: number;
  category: string | null;
  seq: number | null;
  createdBy: string | null;
  createdDate: string | null;
}


@Injectable({ providedIn: 'root' })
export class AttachmentService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = joinUrl(apiPrefix, 'Attachment');

  /** GET /api/Attachment — metadata (no bytes) for one owner record. */
  list(ownerType: string, ownerId: number): Observable<AttachmentDto[]> {
    return this.http
      .get<ApiResponse<AttachmentDto[]>>(this.baseUrl, {
        params: new HttpParams().set('ownerType', ownerType).set('ownerId', ownerId),
      })
      .pipe(map((res) => res.data));
  }

  upload(ownerType: string, ownerId: number, file: File, category?: string, seq?: number): Observable<number> {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('ownerType', ownerType);
    fd.append('ownerId', String(ownerId));
    if (category) fd.append('category', category);
    if (seq != null) fd.append('seq', String(seq));
    return this.http
      .post<ApiResponse<number>>(this.baseUrl, fd)
      .pipe(map((res) => res.data));
  }

  download(id: number): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/${id}/content`, { responseType: 'blob' });
  }

  delete(id: number): Observable<void> {
    return this.http
      .delete<ApiResponse<unknown>>(`${this.baseUrl}/${id}`)
      .pipe(map(() => void 0));
  }
}
