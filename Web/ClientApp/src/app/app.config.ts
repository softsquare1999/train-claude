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
      50:  '#e5edf5',
      100: '#bed1e8',
      200: '#93b3da',
      300: '#6794cb',
      400: '#457dc0',
      500: '#2466b4',
      600: '#1d5aa6',
      700: '#134b94',
      800: '#083c82',
      900: '#003878',
      950: '#002255',
    },
    colorScheme: {
      light: {
        primary: {
          color:        '#003878',
          contrastColor:'#ffffff',
          hoverColor:   '#0d4f9f',
          activeColor:  '#002255',
        },
        highlight: {
          background:   '#fae365',
          focusBackground: '#dcc74c',
          color:        '#211c00',
          focusColor:   '#211c00',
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
