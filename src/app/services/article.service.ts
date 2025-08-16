import { Injectable } from '@angular/core';
import { Firestore, addDoc, collection, collectionData, deleteDoc, doc, getDocs, orderBy, query, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Article } from '../models/article';

@Injectable({ providedIn: 'root' })
export class ArticleService {
  private articlesRef;

  constructor(private firestore: Firestore) {
    this.articlesRef = collection(this.firestore, 'articles');
  }

   

  getArticles(): Observable<Article[]> {
    return collectionData(this.articlesRef, { idField: 'id' }) as Observable<Article[]>;
  }

  addArticle(article: Article) {
    return addDoc(this.articlesRef, article);
  }

  updateArticle(id: string, article: Partial<Article>) {
    const articleDoc = doc(this.firestore, 'articles', id);
    return updateDoc(articleDoc, article);
  }

  deleteArticle(id: string) {
    const articleDoc = doc(this.firestore, 'articles', id);
    return deleteDoc(articleDoc);
  }
}
