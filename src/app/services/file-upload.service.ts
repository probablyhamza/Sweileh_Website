import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FileUploadService {
  private cloudName = 'dv4acbouk';
  private uploadPreset = 'article_pdf_upload';

  async uploadPDF(file: File): Promise<string> {
    if (!file || file.type !== 'application/pdf') {
      throw new Error('Only PDF files are allowed');
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', this.uploadPreset);

    // NOTE: 'auto' detects correct file type (PDF, image, etc.)
    const response = await fetch(`https://api.cloudinary.com/v1_1/${this.cloudName}/auto/upload`, {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Upload failed:', errorText);
      throw new Error('Failed to upload PDF to Cloudinary');
    }

    const data = await response.json();
    console.log('[Cloudinary Upload Success]', data);
    return data.secure_url;
  }
}
