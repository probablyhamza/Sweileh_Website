import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { provideStorage, getStorage } from '@angular/fire/storage';

console.log('--- app.config.ts file loaded! ---');

const firebaseConfig = {
  apiKey: "AIzaSyCjPLjjjMMR5bOWUQsCL5VgX8DhCRbPIuY",
  authDomain: "sweileh-website-69502.firebaseapp.com",
  projectId: "sweileh-website-69502",
  storageBucket: "sweileh-website-69502.firebasestorage.app",
  messagingSenderId: "373211199867",
  appId: "1:373211199867:web:33253e25301ec987dae5de"
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withFetch()),
    provideRouter(routes),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideFirestore(() => getFirestore()),
    provideAuth(() => getAuth()),
    provideStorage(() => getStorage())
  ]
};

// // src/main.ts
// import { bootstrapApplication, importProvidersFrom } from '@angular/platform-browser';
// import { provideRouter } from '@angular/router';
// import { HttpClientModule, HttpClient } from '@angular/common/http';
// import { TranslateLoader, TranslateModule, TranslateService } from '@ngx-translate/core';
// import { TranslateHttpLoader } from '@ngx-translate/http-loader';
// import { AppComponent } from './app/app.component';
// import { routes } from './app/app.routes';

// export function HttpLoaderFactory(http: HttpClient) {
//   // يقرأ ملفات الترجمة من assets/i18n/en.json و ar.json
//   return new TranslateHttpLoader(http, '/assets/i18n/', '.json');
// }

// bootstrapApplication(AppComponent, {
//   providers: [
//     provideRouter(routes),
//     importProvidersFrom(
//       HttpClientModule,
//       TranslateModule.forRoot({
//         loader: { provide: TranslateLoader, useFactory: HttpLoaderFactory, deps: [HttpClient] },
//         defaultLanguage: 'ar'
//       })
//     )
//   ]
// });
