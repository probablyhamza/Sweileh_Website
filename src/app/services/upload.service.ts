import { Injectable } from '@angular/core';
import {
  ref,
  uploadBytes,
  getDownloadURL,
  Storage
} from '@angular/fire/storage';

@Injectable({ providedIn: 'root' })
export class UploadService {

  constructor(private storage: Storage) {}

  async uploadFile(file: File, path: string): Promise<string> {
    const fileRef = ref(this.storage, path);
    const snap = await uploadBytes(fileRef, file);
    return getDownloadURL(snap.ref);
  }
}
