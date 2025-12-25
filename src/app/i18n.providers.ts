import { importProvidersFrom } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader, TRANSLATE_HTTP_LOADER_CONFIG } from '@ngx-translate/http-loader';

export function HttpLoaderFactory() {
  return new TranslateHttpLoader();
}

export const i18nProviders = [
  {
    provide: TRANSLATE_HTTP_LOADER_CONFIG,
    useValue: {
      prefix: 'assets/i18n/',
      suffix: '.json'
    }
  },
  importProvidersFrom(
    TranslateModule.forRoot({
      defaultLanguage: 'en',
      loader: { provide: TranslateLoader, useFactory: HttpLoaderFactory, deps: [] }
    })
  )
];
