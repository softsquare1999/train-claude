import { APP_INITIALIZER, ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { KeycloakService } from 'keycloak-angular';
import { MessageService, ConfirmationService } from 'primeng/api';
import { providePrimeNG } from 'primeng/config';
import { definePreset } from '@primeng/themes';
import Aura from '@primeng/themes/aura';
import { provideTranslateService, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { provideToastr } from 'ngx-toastr';
import { routes } from './app.routes';
import { keycloakInitFactory } from './core/authentication/keycloak-init.factory';
import { headerInterceptor } from './core/http/header.interceptor';
import { apiInterceptor } from './core/http/api.interceptor';
import { errorInterceptor } from './core/http/error.interceptor';
import { ConfigurationService } from './core/configuration.service';
import { I18nService } from './core/i18n.service';
import { CompanyService } from './core/authentication/company.service';
import { th } from 'primelocale/js/th.js';

const DadTheme = definePreset(Aura, {
  semantic: {
    primary: {
      50:  '#e5f1fc',
      100: '#b8d9f7',
      200: '#87bff2',
      300: '#56a5ec',
      400: '#2f8fe8',
      500: '#0066cc',   // brand Action Blue
      600: '#0071e3',   // primary-focus
      700: '#005bb3',
      800: '#004a93',
      900: '#003873',
      950: '#00234a',
    },
    colorScheme: {
      light: {
        primary: {
          color:        '#0066cc',
          contrastColor:'#ffffff',
          hoverColor:   '#0071e3',
          activeColor:  '#005bb3',
        },
        highlight: {
          background:   '#0066cc',
          focusBackground: '#0071e3',
          color:        '#ffffff',
          focusColor:   '#ffffff',
        }
      }
    }
  }
});

function createTranslateLoader(http: HttpClient): TranslateHttpLoader {
  return new TranslateHttpLoader(http, '/i18n/', '.json');
}

function appInitFactory(
  config: ConfigurationService,
  i18n: I18nService,
  company: CompanyService,
) {
  return async () => {
    try {
      await config.loadConfig();
      i18n.init();
      company.init();
    } catch (error) {
      console.error('appInitFactory failed', error);
      throw error;
    }
  };
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled',
      })
    ),
    provideHttpClient(withInterceptors([headerInterceptor, apiInterceptor, errorInterceptor])),
    provideAnimationsAsync(),
    provideToastr({
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    }),
    providePrimeNG({
      overlayAppendTo: 'body',
      // primelocale th uses mm/dd/yy — force Thai format dd/mm/yyyy (4-digit Gregorian year)
      translation: { ...th, dateFormat: 'dd/mm/yyyy' },
      theme: {
        preset: DadTheme,
        options: {
          darkModeSelector: '.dark',
          cssLayer: {
            name: 'primeng',
            order: 'tailwind-base, primeng, tailwind-utilities'
          }
        }
      },
      ripple: false,
    }),
    provideTranslateService({
      loader: {
        provide: TranslateLoader,
        useFactory: createTranslateLoader,
        deps: [HttpClient]
      },
      defaultLanguage: 'th'
    }),
    KeycloakService,
    {
      provide: APP_INITIALIZER,
      useFactory: keycloakInitFactory,
      deps: [KeycloakService],
      multi: true,
    },
    {
      provide: APP_INITIALIZER,
      useFactory: appInitFactory,
      deps: [ConfigurationService, I18nService, CompanyService],
      multi: true,
    },
    MessageService,
    ConfirmationService,
  ],
};
