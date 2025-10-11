import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore, Firestore } from '@angular/fire/firestore';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getStorage, provideStorage, Storage } from '@angular/fire/storage';

console.log('--- app.config.ts file loaded! ---');

const firebaseConfig = {
  apiKey: "AIzaSyCjPLjjjMMR5bOWUQsCL5VgX8DhCRbPIuY",
  authDomain: "sweileh-website-69502.firebaseapp.com",
  projectId: "sweileh-website-69502",
  storageBucket: "sweileh-website-69502.firebasestorage.app",
  messagingSenderId: "373211199867",
  appId: "1:373211199867:web:33253e25301ec987dae5de"
};

const app = initializeApp(firebaseConfig);
const firestore = getFirestore(app);
const storage = getStorage(app);

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withFetch()),
    provideRouter(routes),
    { provide: Firestore, useValue: firestore },
    { provide: Storage, useValue: storage }
  ]
};
