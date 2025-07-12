import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LanguageServiceService } from '../../services/language-service.service';


@Component({
  selector: 'app-articles-page',
  imports: [CommonModule],
  templateUrl: './articles-page.component.html',
  styleUrl: './articles-page.component.scss'
})
export class ArticlesPageComponent {

  articles: any[] = [];
  constructor(public langService: LanguageServiceService) {}

   get lang() {
    return this.langService.getLang();
  }

  ngOnInit(): void {
    // Load articles here or via service
  }
}
