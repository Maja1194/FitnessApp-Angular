import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserHasProgramRequest } from '../models/user-has-program-request';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserHasProgramService {

  private baseUrl = 'http://localhost:8080/user-has-program';

  constructor(
    private httpClient: HttpClient,
    private authService: AuthService
  ) { }

  public addUserHasProgram(
    userHasProgramRequest: UserHasProgramRequest): Observable<any> {
    var headers = new HttpHeaders().set(
      'Authorization',
      `Bearer ${this.authService.getAccessToken()}`
    );

    return this.httpClient.post<any>(
      `${this.baseUrl}`, 
      userHasProgramRequest,
      { headers }
    );
  }
}
