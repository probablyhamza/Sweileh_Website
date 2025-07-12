import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LanguageServiceService } from '../../services/language-service.service';
import { ArticleService } from '../../services/article.service';

@Component({
  selector: 'app-articles',
  imports: [CommonModule, RouterModule],
  templateUrl: './articles.component.html',
  styleUrl: './articles.component.scss'
})
export class ArticlesComponent {
  constructor(private articleService: ArticleService, public langService: LanguageServiceService) {}

 

  // articles = [
  //   {
  //     id: 1,
  //     image: '',
  //     title: { en: 'Designing with Purpose', ar: 'التصميم الهادف' },
  //     excerpt: { en: 'Discover how to create visuals that communicate.', ar: 'اكتشف كيفية إنشاء رسومات تواصل الرسالة.' },
  //     link: '#'
  //   },
  //   {
  //     id: 2,
  //     image: '',
  //     title: { en: 'Personal Brand Building', ar: 'بناء علامة تجارية شخصية' },
  //     excerpt: { en: 'Define your brand voice and imagery.', ar: 'حدد صوت علامتك البصرية وصورتها.' },
  //     link: '#'
  //   },
  //   {
  //     id: 3,
  //     image: '',
  //     title: { en: 'Color Psychology', ar: 'علم نفس الألوان' },
  //     excerpt: { en: 'See how colors influence emotions.', ar: 'شاهد كيف تؤثر الألوان على المشاعر.' },
  //     link: '#'
  //   }
  // ];

  articles: any[] = [];

  heading = {
    en: 'Articles',
    ar: 'مقالات'
  };

  ngOnInit() {
    this.articleService.getArticles().subscribe(data => {
      this.articles = data;
    });
  }


   get lang() {
    return this.langService.getLang();
  }
}
