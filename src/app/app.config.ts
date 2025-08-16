import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getStorage, provideStorage } from '@angular/fire/storage';


console.log('--- app.config.ts file loaded! ---');

const firebaseConfig = {
        apiKey: "AIzaSyCjPLjjjMMR5bOWUQsCL5VgX8DhCRbPIuY",
     authDomain: "sweileh-website-69502.firebaseapp.com",
     projectId: "sweileh-website-69502",
     storageBucket: "sweileh-website-69502.firebasestorage.app",
     messagingSenderId: "373211199867",
     appId: "1:373211199867:web:33253e25301ec987dae5de"
    }

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }),
     provideRouter(routes),
     provideHttpClient(withFetch()),  
     provideHttpClient(),
     provideFirebaseApp(() => initializeApp(firebaseConfig)),
     
    provideFirestore(() => getFirestore()),
    provideAuth(() => getAuth()),
    provideStorage(() => getStorage())
    ],
};
