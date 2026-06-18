import { Injectable } from '@angular/core';
import { environment } from '@env/environment';

export type IServerConfiguration = {
  ReportUrl: string;
  languages: Array<{ value: string; text: string }>;
};

@Injectable({ providedIn: 'root' })
export class ConfigurationService {
  private configuration: IServerConfiguration = {
    ReportUrl: environment.reportUrl,
    languages: [
      { value: 'TH', text: 'ไทย' },
      { value: 'EN', text: 'English' },
    ],
  };

  async loadConfig(): Promise<void> {
    try {
      this.configuration = {
        ...this.configuration,
        ReportUrl: environment.reportUrl,
      };
    } catch (error) {
      console.error('ConfigurationService.loadConfig failed', error);
      throw error;
    }
  }

  getConfig(): IServerConfiguration {
    try {
      return this.configuration;
    } catch (error) {
      console.error('ConfigurationService.getConfig failed', error);
      throw error;
    }
  }
}
