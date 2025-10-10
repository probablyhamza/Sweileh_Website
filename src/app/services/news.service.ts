// // src/app/services/news.service.ts

// import { Injectable } from '@angular/core';
// import {
//   Firestore,
//   collection,
//   collectionData,
//   doc,
//   docData,
//   limit,
//   orderBy,
//   query,
//   getDocs,
//   startAfter,
//   QueryDocumentSnapshot,
// } from '@angular/fire/firestore';
// import { Observable } from 'rxjs';
// import { NewsArticle } from '../models/news';

// @Injectable({
//   providedIn: 'root'
// })
// export class NewsService {
//   private newsCollection;

//   constructor(private firestore: Firestore) {
//     this.newsCollection = collection(this.firestore, 'news');
//   }

//   // Get the 3 most recent news articles for the preview component
//   getRecentNews(): Observable<NewsArticle[]> {
//     const recentNewsQuery = query(
//       this.newsCollection,
//       orderBy('createdAt', 'desc'),
//       limit(3)
//     );
//     return collectionData(recentNewsQuery, { idField: 'id' }) as Observable<NewsArticle[]>;
//   }

//   // Get a single news article by its ID for the detail page
//   getNewsById(id: string): Observable<NewsArticle> {
//     const newsDocument = doc(this.firestore, `news/${id}`);
//     return docData(newsDocument, { idField: 'id' }) as Observable<NewsArticle>;
//   }

//  async getNewsPage(
//     pageSize: number,
//     lastVisible: QueryDocumentSnapshot<unknown> | null
//   ): Promise<{ articles: NewsArticle[], lastDoc: QueryDocumentSnapshot<unknown> }> {

//     // Base query with ordering and limit
//     const constraints = [
//       orderBy('createdAt', 'desc'),
//       limit(pageSize)
//     ];

//     // Construct the final query, adding startAfter if lastVisible exists
//     const newsQuery = lastVisible
//       ? query(collection(this.firestore, 'news'), ...constraints, startAfter(lastVisible))
//       : query(collection(this.firestore, 'news'), ...constraints);

//     // Execute the query
//     const documentSnapshots = await getDocs(newsQuery);

//     // Get the data from the documents
//     const articles = documentSnapshots.docs.map(d => ({ id: d.id, ...d.data() })) as NewsArticle[];

//     // Get the last document from the current batch
//     const lastDoc = documentSnapshots.docs[documentSnapshots.docs.length - 1];

//     return { articles, lastDoc };
//   }
// }

import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { NewsItem, NewsArticle } from '../models/news';

const LS_KEY_ITEMS = 'app_news_items_v1';
const LS_KEY_ARTICLES = 'app_news_articles_v1';

@Injectable({ providedIn: 'root' })
export class NewsService {
  private _items$ = new BehaviorSubject<NewsItem[]>(this.loadItems());
  private _articles$ = new BehaviorSubject<NewsArticle[]>(this.loadArticles());

  // عرض كل الأخبار كـ Observable
  readonly news$ = this._items$.asObservable();

  // ====== عمليات إضافة/حذف (لما تستخدم صفحة الأدمن) ======
  addNewsItem(item: Omit<NewsItem, 'id'> & { id?: string }) {
    const withId: NewsItem = { id: item.id ?? crypto.randomUUID(), ...item };
    const next = [withId, ...this._items$.value].sort((a, b) => +b.publishedAt - +a.publishedAt);
    this._items$.next(next);
    localStorage.setItem(LS_KEY_ITEMS, JSON.stringify(next));
    return withId.id;
  }

  addNewsArticle(article: Omit<NewsArticle, 'id'> & { id?: string }) {
    const withId: NewsArticle = { id: article.id ?? crypto.randomUUID(), ...article };
    const next = [withId, ...this._articles$.value];
    this._articles$.next(next);
    localStorage.setItem(LS_KEY_ARTICLES, JSON.stringify(next));
    return withId.id;
  }

  // جلب تفاصيل خبر لصفحة news-detail
  getNewsById(id: string): Observable<NewsArticle> {
    // مبدئيًا من الـ localStorage؛ لو عندك Firestore استبدل هذا بمناداة فعلية
    const found = this._articles$.value.find(a => a.id === id);
    return found ? of(found) : of({
      id, title: 'Not Found', content: '<p>Article not found.</p>',
      thumbnailUrl: '', createdAt: { toDate: () => new Date() }
    });
  }

  // آخر N أخبار (Observable)
  latest$(n = 3): Observable<NewsItem[]> {
    return this.news$.pipe(
      map(list => list.slice().sort((a, b) => +b.publishedAt - +a.publishedAt).slice(0, n))
    );
  }

  // ====== تحميل/حفظ محلي ======
  private loadItems(): NewsItem[] {
    try {
      const raw = localStorage.getItem(LS_KEY_ITEMS);
      const parsed: NewsItem[] = raw ? JSON.parse(raw) : [];
      // حوّل publishedAt لسنة Date
      parsed.forEach(x => (x.publishedAt = new Date(x.publishedAt)));
      return parsed;
    } catch { return []; }
  }

  private loadArticles(): NewsArticle[] {
    try {
      const raw = localStorage.getItem(LS_KEY_ARTICLES);
      const parsed: NewsArticle[] = raw ? JSON.parse(raw) : [];
      return parsed;
    } catch { return []; }
  }

  // اجعلها داخل export class NewsService { ... }
add(payload: { title: string; details: string; date: string; imageUrl: string }): string {
  const id = crypto.randomUUID();

  // 1) NewsItem لبطاقات القائمة/الهوم
  this.addNewsItem({
    id,
    title: payload.title,
    excerpt:
      payload.details.length > 160
        ? payload.details.slice(0, 160) + '…'
        : payload.details,
    imageUrl: payload.imageUrl,
    publishedAt: new Date(payload.date)
  });

  // 2) NewsArticle لصفحة التفاصيل
  this.addNewsArticle({
    id,
    title: payload.title,
    content: payload.details,        // لو عندك WYSIWYG حط الـ HTML هنا
    thumbnailUrl: payload.imageUrl,
    // إبقاء createdAt متوافق مع القالب الحالي (عنده toDate()):
    createdAt: { toDate: () => new Date(payload.date) }
  });

  return id;
}

// إرجاع مصفوفة مرتبة تنازليًا بالتاريخ (نفس سلوكك القديم)
items(): NewsItem[] {
  return this._items$.value
    .slice()
    .sort((a, b) => +b.publishedAt - +a.publishedAt);
}

}
