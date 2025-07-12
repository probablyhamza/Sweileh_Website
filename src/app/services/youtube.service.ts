import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class YoutubeService {

  private apiKey = 'AIzaSyDUda1Y9dudj7ULsp5ZIkINtC4Q5ifSFDU';
  private channelId = 'UCR-rPnKsKNjg1u8DbcKaCmg';

  constructor(private http: HttpClient) { }

  getVideos(): Observable<any[]> {
    const url = `https://www.googleapis.com/youtube/v3/search?key=${this.apiKey}&channelId=${this.channelId}&part=snippet,id&order=date&maxResults=9`;

    return this.http.get<any>(url).pipe(
      map(response =>
        response.items.filter((item: { id: { kind: string; }; }) => item.id.kind === 'youtube#video')
      )
    );
  }
}
