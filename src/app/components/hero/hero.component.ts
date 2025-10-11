import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageServiceService } from '../../services/language-service.service';
import { HeroService } from '../../services/hero.service';
import { Observable } from 'rxjs';
import { Firestore } from '@angular/fire/firestore';
import { Storage } from '@angular/fire/storage';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  providers: [HeroService],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit {
  heroData: any = {};
  public lang$!: Observable<'en' | 'ar'>;
  isCollapsed = false;

  constructor(
    private heroService: HeroService,
    public langService: LanguageServiceService
  ) {}

  async ngOnInit() {
    this.lang$ = this.langService.lang$;
    const fetchedData = await this.heroService.getHeroData();
    if (fetchedData) this.heroData = fetchedData;
  }

  get currentLang() {
    return this.langService.getLang();
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
