import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { MenuItem, MenuMaster, PageRequest, PageResult } from './eremt09.model';
import { getMockPage, MOCK_MASTER, MOCK_MENUS } from './eremt09.mock';

@Injectable()
export class Eremt09Service {
  private readonly http = inject(HttpClient);

  getMenus(request: PageRequest): Observable<PageResult<MenuItem>> {
    if (environment.skipAuth) return of(getMockPage(request)).pipe(delay(300));
    const params = new HttpParams({ fromObject: request as unknown as Record<string, string | number> });
    return this.http.get<PageResult<MenuItem>>('eremt09', { params });
  }

  getMenu(menuCode: string): Observable<MenuItem> {
    if (environment.skipAuth) {
      const item = MOCK_MENUS.find(m => m.menuCode === menuCode);
      return of(item!).pipe(delay(200));
    }
    return this.http.get<MenuItem>('eremt09/detail', { params: { menuCode } });
  }

  getMaster(): Observable<MenuMaster> {
    if (environment.skipAuth) return of(MOCK_MASTER).pipe(delay(200));
    return this.http.get<MenuMaster>('eremt09/master');
  }

  save(menu: MenuItem): Observable<MenuItem> {
    if (environment.skipAuth) return of({ ...menu, rowVersion: 'mock-v1' }).pipe(delay(400));
    return this.http.post<MenuItem>('eremt09', menu);
  }

  delete(menuCode: string, rowVersion: string): Observable<void> {
    if (environment.skipAuth) return of(undefined as void).pipe(delay(300));
    return this.http.delete<void>('eremt09', { params: { menuCode, rowVersion } });
  }
}
