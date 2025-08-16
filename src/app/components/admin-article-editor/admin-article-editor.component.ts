import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Article } from '../../models/article';
import { ArticleService } from '../../services/article.service';
import { FileUploadService } from '../../services/file-upload.service';

@Component({
  selector: 'app-admin-article-editor',
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true, // Add this if you're using standalone components
  templateUrl: './admin-article-editor.component.html',
  styleUrl: './admin-article-editor.component.scss'
})
export class AdminArticleEditorComponent {
articleForm!: FormGroup;
selectedPDFFile?: File;
  articles: Article[] = [];
  editingArticleId: string | null = null;

  constructor(private fb: FormBuilder, private articleService: ArticleService, private fileUploadService: FileUploadService) {}

  ngOnInit(): void {
    this.articleForm = this.fb.group({
      title: this.fb.group({
        en: ['', Validators.required],
        ar: ['', Validators.required]
      }),
      excerpt: this.fb.group({
        en: ['', Validators.required],
        ar: ['', Validators.required]
      }),
      
      pdfUrl: [''] 
    });

    this.loadArticles();
  }

  async loadArticles() {
    this.articleService.getArticles().subscribe(data => {
      this.articles = data;
    });
  }

  

  editArticle(article: Article, id: string) {
    this.editingArticleId = id;
    this.articleForm.patchValue(article);
  }

  async deleteArticle(id: string) {
    if (confirm('Are you sure you want to delete this article?')) {
      await this.articleService.deleteArticle(id);
    }
  }

  cancelEdit() {
  this.editingArticleId = null;
  this.articleForm.reset();
}

onPDFSelected(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input?.files?.length) {
    this.selectedPDFFile = input.files[0];
  }
}

async saveArticle() {
  const formValue = this.articleForm.value;

  // Upload PDF if selected
  if (this.selectedPDFFile) {
    const uploadedUrl = await this.fileUploadService.uploadPDF(this.selectedPDFFile);
    formValue.pdfUrl = uploadedUrl;
  }

  if (this.editingArticleId) {
    await this.articleService.updateArticle(this.editingArticleId, formValue);
  } else {
    await this.articleService.addArticle(formValue);
  }

  this.articleForm.reset();
  this.selectedPDFFile = undefined;
  this.editingArticleId = null;
}

}
