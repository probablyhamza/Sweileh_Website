// import { Component, OnInit } from '@angular/core';
// import { NewsService} from '../../services/news.service';
// import { NewsArticle } from '../../models/news';
// import { RouterModule } from '@angular/router';
// import { CommonModule, SlicePipe } from '@angular/common';

// @Component({
//   selector: 'app-news-list',
//   standalone: true,
//   templateUrl: './news-list.component.html',
//   styleUrls: ['./news-list.component.scss'],
//   imports: [CommonModule ,RouterModule, SlicePipe]
// })
// export class NewsListComponent implements OnInit {
//   news: NewsArticle[] = [];
//   lastDoc: any = null;
//   pageSize = 5;
//   loading = false;

//   constructor(private newsService: NewsService) {}

//   async ngOnInit() {
//     await this.loadNews();
//   }

//   async loadNews() {
//     this.loading = true;
//     const { articles, lastDoc } = await this.newsService.getNewsPage(this.pageSize, this.lastDoc);
//     this.news.push(...articles);
//     this.lastDoc = lastDoc;
//     this.loading = false;
//   }
// }

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsService } from '../../services/news.service';

@Component({
  selector: 'app-news-list',
  standalone: true,
  imports: [CommonModule],
  template: `
  
  `,
  styles: [`
   
  `]
})
export class NewsListComponent {
  private news = inject(NewsService);
  get items() { return this.news.items(); }
}
