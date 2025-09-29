
import { Component } from '@angular/core';
import { HeroComponent } from "../components/hero/hero.component";
import { ArticlesComponent } from '../components/articles/articles.component';
import { VideosComponent } from "../components/videos/videos.component";
import { FooterComponent } from "../components/footer/footer.component";
import { WebsitesComponent } from "../components/websites/websites.component";
import { NewsPreviewComponent } from '../components/news-preview/news-preview.component';


@Component({
  selector: 'app-home-page',
  imports: [HeroComponent, ArticlesComponent, VideosComponent, FooterComponent, NewsPreviewComponent, WebsitesComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {

}
