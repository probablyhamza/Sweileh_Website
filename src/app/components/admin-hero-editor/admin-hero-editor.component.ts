import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HeroService } from '../../services/hero.service';

@Component({
  selector: 'app-admin-hero-editor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin-hero-editor.component.html',
  styleUrl: './admin-hero-editor.component.scss'
})
export class AdminHeroEditorComponent implements OnInit {
  heroForm!: FormGroup;
  loading = false;
  selectedFile?: File;
  imagePreviewUrl: string = '';

  constructor(private fb: FormBuilder, private heroService: HeroService) {}

  ngOnInit(): void {
    this.heroForm = this.fb.group({
      name: this.fb.group({
        en: ['', Validators.required],
        ar: ['', Validators.required],
      }),
      bio: this.fb.group({
        en: ['', Validators.required],
        ar: ['', Validators.required],
      }),
      
    });

    this.loadHeroData();
  }

  async loadHeroData() {
    const heroData = await this.heroService.getHeroData();
    if (heroData) {
      this.heroForm.patchValue(heroData);
      this.imagePreviewUrl = heroData['profilePic'] || '';
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input?.files?.length) {
      this.selectedFile = input.files[0];

      // Optional preview:
      const reader = new FileReader();
      reader.onload = () => this.imagePreviewUrl = reader.result as string;
      reader.readAsDataURL(this.selectedFile);
    }
  }

  async saveHero() {
    if (this.heroForm.invalid) return;
    this.loading = true;

    try {
      let formData = this.heroForm.value;

      if (this.selectedFile) {
        const uploadedUrl = await this.heroService.uploadProfilePicture(this.selectedFile);
        formData.profilePic = uploadedUrl;
      }

      await this.heroService.updateHeroData(formData);
      alert('Hero section updated successfully!');
    } catch (err) {
      console.error(err);
      alert('Failed to update hero section.');
    } finally {
      this.loading = false;
    }
  }
}
