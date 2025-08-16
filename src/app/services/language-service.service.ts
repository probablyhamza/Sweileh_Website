import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LanguageServiceService {
  private langSubject = new BehaviorSubject<'en' | 'ar'>('en');

  public lang$ = this.langSubject.asObservable(); // ✅ Clean, predictable name

  getLang() {
    return this.langSubject.value;
  }

  switchLang() {
    const newLang = this.langSubject.value === 'en' ? 'ar' : 'en';
    this.langSubject.next(newLang);
    document.documentElement.lang = newLang;
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  }
}
