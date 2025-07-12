import { Injectable } from '@angular/core';
import { doc, Firestore, getDoc } from 'firebase/firestore';

@Injectable({
  providedIn: 'root'
})
export class HeroService {

  constructor(private firestore: Firestore) { }

  async getHeroData(): Promise<any> {
    const docRef = doc(this.firestore, 'hero', 'main');
    const snap = await getDoc(docRef);
    return snap.exists() ? snap.data() : null;
  }
}
