import { Injectable } from '@angular/core';
import { collection, Firestore, query,  } from 'firebase/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {

  constructor(private firestore: Firestore) { }

  getArticles(): Observable<any[]> {
    const articlesRef = collection(this.firestore, 'articles');
    // If collectionData is not available, use AngularFire or manually wrap onSnapshot
    return new Observable<any[]>(subscriber => {
      // Import getDocs if not already imported
      import('firebase/firestore').then(({ getDocs }) => {
      getDocs(articlesRef).then(snapshot => {
        const articles = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
        }));
        subscriber.next(articles);
        subscriber.complete();
      }).catch(error => subscriber.error(error));
      });
    });
  }
}
