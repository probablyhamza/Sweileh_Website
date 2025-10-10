import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { NewsService } from '../../services/news.service';

@Component({
  selector: 'app-admin-news-editor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: ``
})
export class AdminNewsEditorComponent {
  private fb = inject(FormBuilder);
  private news = inject(NewsService);

  imagePreview = signal<string | null>(null);

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    date: ['', Validators.required],
    details: ['', [Validators.required, Validators.minLength(10)]],
  });

  onFile(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => this.imagePreview.set(reader.result as string);
    reader.readAsDataURL(file);
  }

  onSubmit() {
    if (this.form.invalid || !this.imagePreview()) return;

    this.news.add({
      title: this.form.value.title!,
      details: this.form.value.details!,
      date: this.form.value.date!,
      imageUrl: this.imagePreview()!,
    });

    this.reset();
    alert('تم حفظ الخبر 🎉');
  }

  reset() {
    this.form.reset();
    this.imagePreview.set(null);
  }
}
