import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RssFeedService {
 
  private rssFeedUrl = '/feed/AceFitFacts'; 
  private apiUrl = 'https://api.api-ninjas.com/v1/exercises'; 
  private apiKey = '7zyO3A2TdTjCHnCP1dt/EQ==IqzQaRTxEkyXh4kO'; 

  constructor(private http: HttpClient) { }

  getRssFeed(): Observable<any> {
    const options = {
      responseType: 'text' as 'text',
      headers: new HttpHeaders({
        'Accept': 'application/rss+xml',
      }),
    };
    return this.http.get(this.rssFeedUrl, options);
  }

  getDailyExercises(): Observable<any> {
    const headers = new HttpHeaders({
      'X-Api-Key': this.apiKey 
    });

    return this.http.get<any>(this.apiUrl, { headers });
  }
 
}


