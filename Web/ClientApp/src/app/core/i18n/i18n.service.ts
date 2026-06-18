import { Injectable, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export type SupportedLanguage = 'th' | 'en';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly translate = inject(TranslateService);

  private readonly STORAGE_KEY = 'dad-rental-lang';
  readonly currentLang = signal<SupportedLanguage>(this.getSavedLanguage());

  init(): void {
    try {
      const lang = this.getSavedLanguage();
      this.translate.setDefaultLang('th');
      this.translate.use(lang);
      this.currentLang.set(lang);
    } catch (error) {
      console.error('[I18nService] init error:', error);
    }
  }

  switchLanguage(lang: SupportedLanguage): void {
    try {
      this.translate.use(lang);
      this.currentLang.set(lang);
      localStorage.setItem(this.STORAGE_KEY, lang);
    } catch (error) {
      console.error('[I18nService] switchLanguage error:', error);
    }
  }

  private getSavedLanguage(): SupportedLanguage {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY) as SupportedLanguage;
      return saved === 'en' ? 'en' : 'th';
    } catch (error) {
      console.error('[I18nService] getSavedLanguage error:', error);
      return 'th';
    }
  }
}
