import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { NewsItem, NewsArticle } from '../models/news';

const LS_KEY_ITEMS = 'app_news_items_v1';
const LS_KEY_ARTICLES = 'app_news_articles_v1';

/** Helpers */
function toDate(v: any): Date {
  const d = new Date(v);
  return isNaN(d.getTime()) ? new Date() : d;
}

function toTimestampLike(input: any): { toDate: () => Date } {
  // يحافظ على التوافق مع القالب اللي يستخدم createdAt.toDate()
  if (input && typeof input.toDate === 'function') return input;
  return { toDate: () => toDate(input) };
}

@Injectable({ providedIn: 'root' })
export class NewsService {
  /** الحالة الداخلية */
  private readonly _items$ = new BehaviorSubject<NewsItem[]>(this.loadItems());
  private readonly _articles$ = new BehaviorSubject<NewsArticle[]>(this.loadArticles());

  /** Stream لكل عناصر NewsItem (للبطاقات والقوائم) */
  readonly news$ = this._items$.asObservable();

  // ----------------------------------------------------------------------------
  // Public API
  // ----------------------------------------------------------------------------

  /** إضافة عنصر للبطاقات/الهوم */
  addNewsItem(item: Omit<NewsItem, 'id'> & { id?: string }): string {
    const withId: NewsItem = {
      id: item.id ?? crypto.randomUUID(),
      ...item,
      publishedAt: toDate(item.publishedAt),
    };
    const next = [withId, ...this._items$.value].sort(
      (a, b) => +a.publishedAt < +b.publishedAt ? 1 : -1
    );
    this._items$.next(next);
    this.persist();
    return withId.id;
  }

  /** إضافة مقال صفحة التفاصيل */
  addNewsArticle(article: Omit<NewsArticle, 'id'> & { id?: string }): string {
    const withId: NewsArticle = {
      id: article.id ?? crypto.randomUUID(),
      ...article,
      createdAt: toTimestampLike((article as any).createdAt ?? new Date()),
    };
    const next = [withId, ...this._articles$.value];
    this._articles$.next(next);
    this.persist();
    return withId.id;
  }

  /**
   * إضافة خبر كامل (ينشئ بطاقة + مقال بنفس الـ id)
   * payload.details ممكن تكون HTML أو نص عادي.
   */
  add(payload: { title: string; details: string; date: string; imageUrl: string }): string {
    const id = crypto.randomUUID();

    this.addNewsItem({
      id,
      title: payload.title,
      excerpt: payload.details.length > 160 ? payload.details.slice(0, 160) + '…' : payload.details,
      imageUrl: payload.imageUrl,
      publishedAt: new Date(payload.date),
    });

    this.addNewsArticle({
      id,
      title: payload.title,
      content: payload.details,
      thumbnailUrl: payload.imageUrl,
      createdAt: { toDate: () => new Date(payload.date) },
    });

    return id;
  }

  /** حذف خبر (من البطاقات والمقالات) */
  deleteNews(id: string): void {
    const items = this._items$.value.filter(n => n.id !== id);
    const articles = this._articles$.value.filter(a => a.id !== id);
    this._items$.next(items);
    this._articles$.next(articles);
    this.persist();
  }

  /** إرجاع جميع العناصر مرتبة تنازليًا حسب التاريخ (للاستخدام في news-list) */
  items(): NewsItem[] {
    return this._items$.value
      .slice()
      .sort((a, b) => +a.publishedAt < +b.publishedAt ? 1 : -1);
  }

  /** آخر N عناصر كـ Observable (للـ preview) */
  latest$(n = 3): Observable<NewsItem[]> {
    return this.news$.pipe(
      map(list =>
        list
          .slice()
          .sort((a, b) => +a.publishedAt < +b.publishedAt ? 1 : -1)
          .slice(0, n)
      )
    );
  }

  /** جلب مقال التفاصيل بالـ id (يتوافق مع createdAt.toDate()) */
  getNewsById(id: string): Observable<NewsArticle> {
    const found = this._articles$.value.find(a => a.id === id);
    return found
      ? of(found)
      : of({
          id,
          title: 'Not Found',
          content: '<p>Article not found.</p>',
          thumbnailUrl: '',
          createdAt: { toDate: () => new Date() },
        });
  }

  // ----------------------------------------------------------------------------
  // LocalStorage I/O
  // ----------------------------------------------------------------------------

  /** حفظ الحالتين إلى localStorage مع تسطيح التواريخ لسلاسل قابلة للتخزين */
  private persist(): void {
    // نسخ العناصر مع تحويل publishedAt إلى ISO
    const itemsSnapshot = this._items$.value.map(i => ({
      ...i,
      publishedAt: i.publishedAt.toISOString(),
    }));

    // نسخ المقالات مع تحويل createdAt إلى ISO (باستخراج toDate())
    const articlesSnapshot = this._articles$.value.map(a => ({
      ...a,
      createdAt: (a.createdAt && typeof a.createdAt.toDate === 'function')
        ? a.createdAt.toDate().toISOString()
        : new Date().toISOString(),
    }));

    try {
      localStorage.setItem(LS_KEY_ITEMS, JSON.stringify(itemsSnapshot));
      localStorage.setItem(LS_KEY_ARTICLES, JSON.stringify(articlesSnapshot));
    } catch {
      // تجاهل أخطاء التخزين الصامتة (المساحة ممتلئة مثلاً)
    }
  }

  /** تحميل NewsItem[] من localStorage */
  private loadItems(): NewsItem[] {
    try {
      const raw = localStorage.getItem(LS_KEY_ITEMS);
      const parsed: any[] = raw ? JSON.parse(raw) : [];
      return parsed.map((x) => ({
        ...x,
        publishedAt: toDate(x.publishedAt),
      })) as NewsItem[];
    } catch {
      return [];
    }
  }

  /** تحميل NewsArticle[] من localStorage مع تحويل createdAt إلى toDate() */
  private loadArticles(): NewsArticle[] {
    try {
      const raw = localStorage.getItem(LS_KEY_ARTICLES);
      const parsed: any[] = raw ? JSON.parse(raw) : [];
      return parsed.map((a) => ({
        ...a,
        createdAt: toTimestampLike(a.createdAt),
      })) as NewsArticle[];
    } catch {
      return [];
    }
  }
}
