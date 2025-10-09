// import { CommonModule } from '@angular/common';
// import { Component, OnInit, OnDestroy } from '@angular/core';

// @Component({
//   selector: 'app-websites',
//   imports: [CommonModule],
//   templateUrl: './websites.component.html',
//   styleUrls: ['./websites.component.scss']
// })
// export class WebsitesComponent implements OnInit, OnDestroy {
//   relatedSites = [
//     { name: 'Google', url: 'https://www.google.com', logo: '/logos/google.png' },
//     { name: 'YouTube', url: 'https://www.youtube.com', logo: '/logos/dib.png' },
//     { name: 'Angular', url: 'https://angular.io', logo: '/logos/google.png' },
//     { name: 'GitHub', url: 'https://github.com', logo: '/logos/youtuube.png' },
//     { name: 'Stack Overflow', url: 'https://stackoverflow.com', logo: '/logos/abudhabi.png' },
//   ];

//   currentIndex = 0;
//   itemsPerView = 1; // show 2 logos at once

//   private intervalId: any;

//   ngOnInit() {
//     this.intervalId = setInterval(() => this.nextSlide(), 3000);
//   }

//   ngOnDestroy() {
//     clearInterval(this.intervalId);
//   }

//   nextSlide() {
//     const maxIndex = this.relatedSites.length - this.itemsPerView;
//     this.currentIndex = (this.currentIndex + 1) > maxIndex ? 0 : this.currentIndex + 1;
//   }

//   // trackBy improves ngFor performance
//   trackByName(index: number, item: any) {
//     return item.name;
//   }
// }

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

type Site = { name: string; url: string; logo: string };

@Component({
  selector: 'app-websites',
  standalone: true,              // إذا مشروعك Standalone خلّيها موجودة
  imports: [CommonModule],
  templateUrl: './websites.component.html',
  styleUrls: ['./websites.component.scss'],
})
export class WebsitesComponent {
  relatedSites: Site[] = [
    { name: 'Google',         url: 'https://www.google.com',      logo: '/logos/google.png' },
    { name: 'YouTube',        url: 'https://www.youtube.com',     logo: '/logos/dib.png' },   // تأكّد من اسم الملف
    { name: 'Angular',        url: 'https://angular.io',          logo: '/logos/google.png' },   // تأكّد من اسم الملف
    { name: 'GitHub',         url: 'https://github.com',          logo: '/logos/youtuube.png' },    // تأكّد من اسم الملف
    { name: 'Stack Overflow', url: 'https://stackoverflow.com',   logo: '/logos/abudhabi.png' }, // تأكّد من اسم الملف
  ];

  trackByName(index: number, item: Site) {
    return item.name;
  }
}
