import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PasswordRequest } from '../models/password-request';
import { User } from '../models/user';
import { UserUpdateRequest } from '../models/user-update-request';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private url = 'http://localhost:8080/users';

  constructor(private httpClient: HttpClient, private authService: AuthService) { }

  public updatePassword(request: PasswordRequest, username: string): Observable<any>  {
    var header = {
      headers: new HttpHeaders().set(
        'Authorization',
        `Bearer ${this.authService.getAccessToken()}`
      ),
      responseType: 'text' as 'json' 
    };
    return this.httpClient.put<any>(`${this.url}/uppdate-pass/${username}`, request, header);
  }

  public updateUser(request: UserUpdateRequest, username: string): Observable<any> {
    var header = {
      headers: new HttpHeaders().set(
        'Authorization',
        `Bearer ${this.authService.getAccessToken()}`
      ),
    };
    return this.httpClient.put(`${this.url}/update/${username}`, request, header);
}

public getAllUsers() {
  var header = {
    headers: new HttpHeaders().set(
      'Authorization',
      `Bearer ${this.authService.getAccessToken()}`
    ),
  };
  return this.httpClient.get<User[]>(`${this.url}`, header);
}

public getUserByUsername(username: string): Observable<User> {
  var header = {
    headers: new HttpHeaders().set(
      'Authorization',
      `Bearer ${this.authService.getAccessToken()}`
    ),
  };

  return this.httpClient.get<User>(
    `${this.url}/findByUsername?username=${username}`, header);
}


}
