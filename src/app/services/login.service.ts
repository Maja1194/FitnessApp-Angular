import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoginRequest } from '../models/login-request';
import { LoginResponse } from '../models/login-response';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private baseUrl = 'http://localhost:8080';

  constructor(private httpClient: HttpClient) { }

  authenticate(request: LoginRequest): Observable<any> {
    return this.httpClient.post<LoginResponse>(`${this.baseUrl}/login`, request);
  }
}
