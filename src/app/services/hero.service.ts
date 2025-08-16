import { Injectable, NgZone } from '@angular/core';
import { doc, DocumentData, Firestore, getDoc, setDoc, updateDoc } from '@angular/fire/firestore';
import { Storage, getDownloadURL, ref, uploadBytes } from '@angular/fire/storage';

@Injectable({
  providedIn: 'root'
})
export class HeroService {

  constructor(private firestore: Firestore, private ngZone: NgZone, private storage: Storage) { }

  private get heroDocRef() {
    return doc(this.firestore, 'hero', 'main');
  }

  async getHeroData(): Promise<DocumentData | null> {
    const docRef = doc(this.firestore, 'hero','main');
    const snap = await getDoc(docRef);
    if (snap.exists()) {
    const data = snap.data();
    console.log('[Hero Data Loaded]', data); // ✅ Log the result
    return data;
  } else {
    console.warn('[Hero Data Not Found]');
    return null;
  }
  }

  async updateHeroData(data: any): Promise<void> {
    const docRef = doc(this.firestore, 'hero', 'main');
    await updateDoc(docRef, data);
  }

  async uploadProfilePicture(file: File): Promise<string> {
    const path = `profilePictures/${Date.now()}_${file.name}`;
    const storageRef = ref(this.storage, path);
    const snap = await uploadBytes(storageRef, file);
    return await getDownloadURL(snap.ref);
  }
}
