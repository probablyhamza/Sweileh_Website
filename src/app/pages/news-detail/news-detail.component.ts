// src/app/pages/news-detail/news-detail.component.ts

import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { NewsArticle } from '../../models/news';
import { NewsService } from '../../services/news.service';

@Component({
  selector: 'app-news-detail',
  templateUrl: './news-detail.component.html',
  styleUrls: ['./news-detail.component.scss'],
  imports: [CommonModule]
})
export class NewsDetailComponent implements OnInit {
  article$!: Observable<NewsArticle>;

  constructor(
    private route: ActivatedRoute,
    private newsService: NewsService
  ) {}

  ngOnInit(): void {
    // Get the 'id' from the URL and fetch the corresponding article
    this.article$ = this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        if (id) {
          return this.newsService.getNewsById(id);
        }
        // Handle case where ID is null or redirect
        return new Observable<NewsArticle>(); // Or handle error appropriately
      })
    );
  }
}