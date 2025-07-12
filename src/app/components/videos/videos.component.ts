import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { YoutubeService } from '../../services/youtube.service';
import { LanguageServiceService } from '../../services/language-service.service';



@Component({
  selector: 'app-videos',
  imports: [CommonModule],
  templateUrl: './videos.component.html',
  styleUrl: './videos.component.scss'
})
export class VideosComponent {
  videos: any[] = [];
  videoGroups: any[][] = [];

  constructor(private youtube: YoutubeService, public langService: LanguageServiceService) {}

  heading = {
    en: 'Videos',
    ar: 'مقاطع الفيديو'
  };

  ngOnInit(): void {
    this.youtube.getVideos().subscribe(data => {
      this.videos = data;
      this.videoGroups = this.groupVideos(data, 3); // groups of 3
    });
  }

    groupVideos(videos: any[], groupSize: number): any[][] {
    const groups = [];
    for (let i = 0; i < videos.length; i += groupSize) {
      groups.push(videos.slice(i, i + groupSize));
    }
    return groups;
  }
  
  getThumbnail(video: any): string {
    return video.snippet.thumbnails.high.url;
  }

  getVideoUrl(video: any): string {
    return `https://www.youtube.com/watch?v=${video.id.videoId}`;
  }

  get lang() {
    return this.langService.getLang();
  }
}
