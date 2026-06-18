import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { combineLatest, map, switchMap, take } from 'rxjs';
import { environment } from '@env/environment';
import { I18nService } from '@app/core/i18n.service';
import { AuthService } from '@app/core/authentication/auth.service';
import { ConfigurationService } from '@app/core/configuration.service';
import { CompanyService } from '@app/core/authentication/company.service';

export enum ContentType {
  PDF = 'PDF',
  EXCEL = 'XLSX',
  WORD = 'DOCX',
  DOCX = 'DOCX',
}

export type DefaultCriteria = {
  company_code: string;
  lin_id: string;
  user_name: string;
  ip_address: string;
};

export type ReportParam = {
  paramsJson: Record<string, unknown>;
  module: string;
  reportName: string;
  exportType: ContentType;
  autoLoadLabel?: string;
  fileName?: string;
  autoConvertValue?: boolean;
};

export enum ViewOption {
  Download,
  Open,
}

@Injectable({ providedIn: 'root' })
export class ReportService {
  constructor(
    private readonly http: HttpClient,
    private readonly cs: CompanyService,
    private readonly lang: I18nService,
    private readonly auth: AuthService,
    private readonly config: ConfigurationService,
  ) {}

  private getFileNameFromResponseContentDisposition(response: HttpResponse<Blob>): string {
    try {
      const contentDisposition = response.headers.get('content-disposition') ?? '';
      const matches = /filename=([^;]+)/i.exec(contentDisposition);
      return (matches?.[1] ?? 'untitled').replace(/"/g, '').trim();
    } catch (error) {
      console.error('ReportService.getFileNameFromResponseContentDisposition failed', error);
      throw error;
    }
  }

  private getContentType(response: HttpResponse<Blob>): string {
    try {
      return response.headers.get('content-type') ?? '';
    } catch (error) {
      console.error('ReportService.getContentType failed', error);
      throw error;
    }
  }

  private createUrl(resp: HttpResponse<Blob>, viewOption: ViewOption): void {
    try {
      const fileName = this.getFileNameFromResponseContentDisposition(resp);
      const type = this.getContentType(resp);
      const blob = new Blob([resp.body!], { type });
      const blobUrl = URL.createObjectURL(blob);

      if (viewOption === ViewOption.Download) {
        const anchor = document.createElement('a');
        anchor.href = blobUrl;
        anchor.target = '_blank';
        anchor.download = fileName;
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
      }

      if (viewOption === ViewOption.Open) {
        if (type !== 'application/pdf') {
          throw new Error('Can only preview pdf file.');
        }
        window.open(blobUrl, '_blank', 'noreferrer');
      }

      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error('ReportService.createUrl failed', error);
      throw error;
    }
  }

  private getReport(param: ReportParam) {
    try {
      return combineLatest([this.cs.company, this.auth.getUser()]).pipe(
        take(1),
        switchMap(([company, user]) => {
          const system: DefaultCriteria = {
            company_code: company.value,
            lin_id: this.lang.language?.toUpperCase() ?? this.lang.defaultLanguage.toUpperCase(),
            user_name: user.profile.preferred_username,
            ip_address: '',
          };
          Object.assign(param.paramsJson, system);
          const url = environment.production
            ? `${this.config.getConfig().ReportUrl}/exportReport`
            : `${environment.reportUrl}/exportReport`;
          return this.http.post(url, param, { responseType: 'blob', observe: 'response' });
        }),
      );
    } catch (error) {
      console.error('ReportService.getReport failed', error);
      throw error;
    }
  }

  previewReport(param: ReportParam) {
    try {
      if (param.exportType !== ContentType.PDF) {
        throw new Error('Can only preview pdf file.');
      }
      return this.getReport(param).pipe(
        map((resp) => new Blob([resp.body!], { type: this.getContentType(resp) })),
      );
    } catch (error) {
      console.error('ReportService.previewReport failed', error);
      throw error;
    }
  }

  downloadReport(param: ReportParam) {
    try {
      return this.getReport(param).pipe(
        map((resp) => this.createUrl(resp, ViewOption.Download)),
      );
    } catch (error) {
      console.error('ReportService.downloadReport failed', error);
      throw error;
    }
  }

  openReport(param: ReportParam) {
    try {
      if (param.exportType !== ContentType.PDF) {
        throw new Error('Can only preview pdf file.');
      }
      return this.getReport(param).pipe(
        map((resp) => this.createUrl(resp, ViewOption.Open)),
      );
    } catch (error) {
      console.error('ReportService.openReport failed', error);
      throw error;
    }
  }

  formatDate(date: Date | null | undefined): string | null {
    try {
      if (!date) return null;
      const day = date.getDate().toString().padStart(2, '0');
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const year = date.getFullYear().toString();
      return [year, month, day].join('-');
    } catch (error) {
      console.error('ReportService.formatDate failed', error);
      throw error;
    }
  }
}
