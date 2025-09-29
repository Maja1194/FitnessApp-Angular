// message.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginService } from './login.service';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  private baseUrl = 'http://localhost:8080/messages';

  constructor(private httpClient: HttpClient, private authService: AuthService) {}

  sendMessage(message: any): Observable<any> {
    var header = {
      headers: new HttpHeaders().set(
        'Authorization',
        `Bearer ${this.authService.getAccessToken()}`
      ),
    };
    return this.httpClient.post(`${this.baseUrl}`, message, header);
  }

  sendMessageToCounselor(message: any): Observable<any> {
    var header = {
      headers: new HttpHeaders().set(
        'Authorization',
        `Bearer ${this.authService.getAccessToken()}`
      ),
    };
    return this.httpClient.post(`${this.baseUrl}/counselor`, message, header);
  }

  getMessagesBetweenUsers(userId: any, receiverId: any): Observable<any[]> {
    const headers = new HttpHeaders().set(
      'Authorization',
      `Bearer ${this.authService.getAccessToken()}`
    );
    return this.httpClient.get<any[]>(`${this.baseUrl}/${userId}/${receiverId}`, { headers });
}
}
