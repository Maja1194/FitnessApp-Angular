import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ActivityService {
  private baseUrl = 'http://localhost:8080/activities';

  constructor(private httpClient: HttpClient, private authService: AuthService) { }

  getActivityLogsByUserId(userId: number): Observable<any[]> {
    return this.httpClient.get<any[]>(`${this.baseUrl}/${userId}`);
  }

  saveActivity(activity: any): Observable<any> {
    var header = {
      headers: new HttpHeaders().set(
        'Authorization',
        `Bearer ${this.authService.getAccessToken()}`
      ),
    };
    return this.httpClient.post<any>(this.baseUrl, activity, header);
  }
}
