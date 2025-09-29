import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SignUpRequest } from '../models/sign-up-request';

@Injectable({
  providedIn: 'root'
})
export class SignUpService {

  private baseUrl = 'http://localhost:8080';

  constructor(private httpClient: HttpClient) { }

  signUp(request: SignUpRequest) : Observable<any> {
    return this.httpClient.post<any>(`${this.baseUrl}/sign-up`, request,  { responseType: 'text' as 'json' });
  }

  activateAccount(token: string): Observable<any> {
    return this.httpClient.get<any>(`${this.baseUrl}/activate?token=${token}`, { responseType: 'text' as 'json' });
  }

}
