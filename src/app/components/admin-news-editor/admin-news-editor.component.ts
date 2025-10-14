import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule, DatePipe, NgIf, NgFor } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { NewsService } from '../../services/news.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-news-editor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DatePipe, NgIf, NgFor,RouterModule],
  templateUrl: './admin-news-editor.component.html',
  styleUrls: ['./admin-news-editor.component.scss']
})
export class AdminNewsEditorComponent {
  private fb = inject(FormBuilder);
  private news = inject(NewsService);

  // لرفع الصورة + المعاينة
  imagePreview = signal<string | null>(null);

  // نموذج الإضافة
  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    date: ['', Validators.required],
    details: ['', [Validators.required, Validators.minLength(10)]],
  });

  // تحديد متعدد للحذف
  private _selected = signal<Set<string>>(new Set<string>());
  selectedCount = computed(() => this._selected().size);

  // === واجهة عرض الأخبار ===
  items() {
    return this.news.items(); // مرتبة تنازليًا جاهزة من السيرفس
  }

  trackById = (_: number, n: { id: string }) => n.id;

  isSelected(id: string) {
    return this._selected().has(id);
  }

  toggleSelect(id: string, checked: boolean) {
    const s = new Set(this._selected());
    if (checked) s.add(id);
    else s.delete(id);
    this._selected.set(s);
  }

  clearSelection() {
    this._selected.set(new Set());
  }

  deleteNews(id: string) {
    const item = this.items().find(i => i.id === id);
    const title = item?.title ?? 'هذا الخبر';
    if (confirm(`تأكيد حذف: ${title} ؟`)) {
      this.news.deleteNews(id);
      // لو كان محدد ضمن المجموعة، شيله
      if (this._selected().has(id)) {
        const s = new Set(this._selected());
        s.delete(id);
        this._selected.set(s);
      }
    }
  }

  deleteSelected() {
    if (this._selected().size === 0) return;
    if (!confirm(`تأكيد حذف (${this._selected().size}) خبر؟`)) return;
    for (const id of this._selected()) {
      this.news.deleteNews(id);
    }
    this.clearSelection();
  }

  // === رفع صورة ===
  onFile(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => this.imagePreview.set(reader.result as string);
    reader.readAsDataURL(file);
  }

  // === حفظ خبر جديد ===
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
