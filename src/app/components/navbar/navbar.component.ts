// import { Component, HostListener } from '@angular/core';
// import { RouterModule } from '@angular/router';
// import { LanguageServiceService } from '../../services/language-service.service';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-navbar',
//   standalone: true,
//   imports: [RouterModule, CommonModule],
//   templateUrl: './navbar.component.html',
//   styleUrl: './navbar.component.scss'
// })
// export class NavbarComponent {
//   isScrolled = false;

//   constructor(public langService: LanguageServiceService) {}

//   navLinks = {
//     en: [
//       { label: 'Home', path: '#home' },
//       { label: 'Articles', path: '#articles' },
//       { label: 'Videos', path: '#videos' },
//     ],
//     ar: [
//       { label: 'الرئيسية', path: '#home' },
//       { label: 'المقالات', path: '#articles' },
//       { label: 'الفيديوهات', path: '#videos' },
//     ]
//   };

//   get currentLang() {
//     return this.langService.getLang();
//   }

//   switchLang() {
//     this.langService.switchLang();
//   }

//   scrollToSection(id: string): void {
//     const el = document.getElementById(id);
//     if (el) {
//       el.scrollIntoView({ behavior: 'smooth', block: 'start' });

//       const navbar = document.querySelector('.navbar-collapse');
//       if (navbar?.classList.contains('show')) {
//         navbar.classList.remove('show');
//       }
//     }
//   }

//   // detect scrolling
//   @HostListener('window:scroll', [])
//   onWindowScroll() {
//     this.isScrolled = window.scrollY > 50;
//   }
// }

import { Component, HostListener } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LanguageServiceService } from '../../services/language-service.service';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, CommonModule, TranslateModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  isScrolled = false;
  constructor(public langService: LanguageServiceService) {}

  // نخزن مفاتيح بدل النصوص
  navLinks = [
    { key: 'nav.home', path: '#home' },
    { key: 'nav.articles', path: '#articles' },
    { key: 'nav.videos', path: '#videos' }
  ];

  get currentLang() { return this.langService.getLang(); }
  switchLang() { this.langService.switchLang(); }

  scrollToSection(id: string): void {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const navbar = document.querySelector('.navbar-collapse');
      if (navbar?.classList.contains('show')) navbar.classList.remove('show');
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() { this.isScrolled = window.scrollY > 50; }
}
