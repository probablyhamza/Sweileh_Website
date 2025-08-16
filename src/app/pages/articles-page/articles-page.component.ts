import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArticleService } from '../../services/article.service';
import { LanguageServiceService } from '../../services/language-service.service';
import { Article } from '../../models/article';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-articles-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './articles-page.component.html',
  styleUrl: './articles-page.component.scss'
})
export class ArticlesPageComponent {
  articles$!: Observable<Article[]>;

  constructor(
    private articleService: ArticleService,
    public langService: LanguageServiceService
  ) {}

  ngOnInit(): void {
    this.articles$ = this.articleService.getArticles();
  }

  get lang() {
    return this.langService.getLang();
  }
}
