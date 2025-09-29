// src/app/components/news-preview/news-preview.component.ts

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { NewsArticle } from '../../models/news';
import { NewsService } from '../../services/news.service';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-news-preview',
  templateUrl: './news-preview.component.html',
  styleUrls: ['./news-preview.component.scss'],
  imports: [DatePipe, CommonModule]
})
export class NewsPreviewComponent implements OnInit {
  recentNews$!: Observable<NewsArticle[]>;

  constructor(private newsService: NewsService, private router: Router) {}

  ngOnInit(): void {
    this.recentNews$ = this.newsService.getRecentNews();
  }

  navigateToArticle(articleId: string): void {
    this.router.navigate(['/news', articleId]);
  }

  seeAllNews(): void {
    this.router.navigate(['/news']);
  }
}