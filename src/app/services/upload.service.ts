import { Injectable } from '@angular/core';
import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL
} from '@angular/fire/storage';

@Injectable({ providedIn: 'root' })
export class UploadService {
  storage = getStorage();

  async uploadFile(file: File, path: string): Promise<string> {
    const fileRef = ref(this.storage, path);
    const snap = await uploadBytes(fileRef, file);
    return getDownloadURL(snap.ref);
  }
}
