import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LanguageServiceService } from '../../services/language-service.service';
import { ArticleService } from '../../services/article.service';
import { Article } from '../../models/article';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-articles',
  imports: [RouterModule, CommonModule],
  templateUrl: './articles.component.html',
  styleUrl: './articles.component.scss'
})
export class ArticlesComponent {
  articles$!: Observable<Article[]>;

  heading = {
    en: 'Articles',
    ar: 'مقالات'
  };

  constructor(
    private articleService: ArticleService,
    public langService: LanguageServiceService
  ) {}

  ngOnInit() {
    this.articles$ = this.articleService.getArticles();
  }

  get lang() {
    return this.langService.getLang();
  }
}
