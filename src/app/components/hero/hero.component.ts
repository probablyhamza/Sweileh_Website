import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { LanguageServiceService } from '../../services/language-service.service';
import { HeroService } from '../../services/hero.service';


@Component({
  selector: 'app-hero',
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements OnInit{
  heroData: any;
  lang!: string;
  constructor(private heroService: HeroService,public langService: LanguageServiceService) {}

  

  ngOnInit() {
    this.lang = this.langService.getLang();
    this.heroService.getHeroData().then(data => {
      this.heroData = data;
    });
  }

  
}
