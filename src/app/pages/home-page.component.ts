import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { HeroComponent } from "../components/hero/hero.component";
import { ArticlesComponent } from '../components/articles/articles.component';
import { VideosComponent } from "../components/videos/videos.component";
import { FooterComponent } from "../components/footer/footer.component";


@Component({
  selector: 'app-home-page',
  imports: [CommonModule, HeroComponent, ArticlesComponent, VideosComponent, FooterComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {

}
