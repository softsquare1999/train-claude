import { Injectable } from '@angular/core';
import { LangChangeEvent, TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { ConfigurationService } from './configuration.service';

const languageKey = 'language';

export enum SupportedLanguages {
  Eng = 'EN',
  Thai = 'TH',
}

@Injectable({ providedIn: 'root' })
export class I18nService {
  defaultLanguage = SupportedLanguages.Thai;
  onLangChanged: Observable<LangChangeEvent>;

  constructor(
    private readonly translateService: TranslateService,
    private readonly config: ConfigurationService,
  ) {
    this.onLangChanged = this.translateService.onLangChange;
  }

  init(defaultLanguage?: string): void {
    try {
      this.translateService.onLangChange.subscribe((event) =>
        localStorage.setItem(languageKey, event.lang),
      );
      this.language = defaultLanguage ?? localStorage.getItem(languageKey) ?? this.defaultLanguage;
    } catch (error) {
      console.error('I18nService.init failed', error);
      throw error;
    }
  }

  set language(language: string) {
    try {
      const normalized = (language ?? this.defaultLanguage).toUpperCase();
      const supported = this.config.getConfig().languages.map((l) => l.value);
      const resolved = supported.includes(normalized) ? normalized : this.defaultLanguage;
      this.translateService.use(resolved.toLowerCase());
    } catch (error) {
      console.error('I18nService.language setter failed', error);
      throw error;
    }
  }

  get language(): string {
    try {
      return (this.translateService.currentLang ?? this.defaultLanguage).toUpperCase();
    } catch (error) {
      console.error('I18nService.language getter failed', error);
      return this.defaultLanguage;
    }
  }
}
