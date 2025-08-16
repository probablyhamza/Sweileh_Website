import { Component } from '@angular/core';
import { AdminHeroEditorComponent } from "../../components/admin-hero-editor/admin-hero-editor.component";
import { AdminArticleEditorComponent } from "../../components/admin-article-editor/admin-article-editor.component";
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin',
  imports: [AdminHeroEditorComponent, AdminArticleEditorComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent {
  constructor(public authService: AuthService) {}
}
