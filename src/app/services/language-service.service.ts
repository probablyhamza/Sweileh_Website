import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LanguageServiceService {
  private lang$ = new BehaviorSubject<'en' | 'ar'>('en');

  currentLang = this.lang$.asObservable();

  getLang() {
    return this.lang$.value;
  }

  switchLang() {
    const newLang = this.lang$.value === 'en' ? 'ar' : 'en';
    this.lang$.next(newLang);
    document.documentElement.lang = newLang;
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  }
}
