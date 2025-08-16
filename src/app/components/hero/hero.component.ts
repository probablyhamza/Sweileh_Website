import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageServiceService } from '../../services/language-service.service';
import { HeroService } from '../../services/hero.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-hero',
  standalone: true, // Add this if you're using standalone components
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit {
  heroData: any = {};
  public lang$!: Observable<'en' | 'ar'>; // ✅ reactive language stream

  constructor(
    private heroService: HeroService,
    public langService: LanguageServiceService
  ) {}

  async ngOnInit() {
    // Subscribe to the reactive language stream
    this.lang$ = this.langService.lang$;

    // Fetch data from Firestore
    const fetchedData = await this.heroService.getHeroData();

    if (fetchedData) {
      this.heroData = fetchedData;
    }

    console.log('[Component Hero Data]', this.heroData);
    console.log('[Component Hero Data]', JSON.stringify(this.heroData, null, 2));
  }
}
