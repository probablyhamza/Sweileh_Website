
import { Component } from '@angular/core';
import { LanguageServiceService } from '../../services/language-service.service';


@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  constructor(public langService: LanguageServiceService) {}
  currentYear = new Date().getFullYear();

  get lang(): 'en' | 'ar' {
    return this.langService.getLang(); // or `currentLang` if it's an observable
  }

  socialLinks = [
    { name: 'YouTube', url: 'https://www.youtube.com/@Dr.MSuwaileh', icon: 'bi bi-youtube' },
    { name: 'Facebook', url: 'https://www.facebook.com/mohammad.sweileh.12', icon: 'bi bi-facebook' },
    { name: 'Instagram', url: 'https://www.instagram.com/dr.mohammadsuwaileh/', icon: 'bi bi-instagram' },
    { name: 'X', url: 'https://x.com/SuwailehDr?t=z92XDVE-yeXxQv-K2bZrgQ&s=08 ', icon: 'bi bi-twitter' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/dr-mohammad-suwaileh-7b6656202/', icon: 'bi bi-linkedin' }
  ];
}
