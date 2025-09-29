// src/app/services/news.service.ts

import { Injectable } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  doc,
  docData,
  limit,
  orderBy,
  query,
  getDocs,
  startAfter,
  QueryDocumentSnapshot,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { NewsArticle } from '../models/news';

@Injectable({
  providedIn: 'root'
})
export class NewsService {
  private newsCollection;

  constructor(private firestore: Firestore) {
    this.newsCollection = collection(this.firestore, 'news');
  }

  // Get the 3 most recent news articles for the preview component
  getRecentNews(): Observable<NewsArticle[]> {
    const recentNewsQuery = query(
      this.newsCollection,
      orderBy('createdAt', 'desc'),
      limit(3)
    );
    return collectionData(recentNewsQuery, { idField: 'id' }) as Observable<NewsArticle[]>;
  }

  // Get a single news article by its ID for the detail page
  getNewsById(id: string): Observable<NewsArticle> {
    const newsDocument = doc(this.firestore, `news/${id}`);
    return docData(newsDocument, { idField: 'id' }) as Observable<NewsArticle>;
  }

 async getNewsPage(
    pageSize: number,
    lastVisible: QueryDocumentSnapshot<unknown> | null
  ): Promise<{ articles: NewsArticle[], lastDoc: QueryDocumentSnapshot<unknown> }> {

    // Base query with ordering and limit
    const constraints = [
      orderBy('createdAt', 'desc'),
      limit(pageSize)
    ];

    // Construct the final query, adding startAfter if lastVisible exists
    const newsQuery = lastVisible
      ? query(collection(this.firestore, 'news'), ...constraints, startAfter(lastVisible))
      : query(collection(this.firestore, 'news'), ...constraints);

    // Execute the query
    const documentSnapshots = await getDocs(newsQuery);

    // Get the data from the documents
    const articles = documentSnapshots.docs.map(d => ({ id: d.id, ...d.data() })) as NewsArticle[];

    // Get the last document from the current batch
    const lastDoc = documentSnapshots.docs[documentSnapshots.docs.length - 1];

    return { articles, lastDoc };
  }
}