import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProgramHasAttribute } from '../models/program-has-attribute';
import { ProgramHasAttributeRequest } from '../models/program-has-attribute-request';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ProgramHasAttributeService {

  private baseUrl = 'http://localhost:8080/program-has-attributes';

  constructor(private httpClient: HttpClient, private authService: AuthService) { }

  public addAttribute(programHasAttributeRequest: ProgramHasAttributeRequest): Observable<any> {
    var header = {
      headers: new HttpHeaders().set(
        'Authorization',
        `Bearer ${this.authService.getAccessToken()}`
      ),
    };
    return this.httpClient.post(
      `${this.baseUrl}`,
      programHasAttributeRequest,
      header
    );
  }

  getAttributesByProgramId(programId: number): Observable<ProgramHasAttribute[]> {
    return this.httpClient.get<ProgramHasAttribute[]>(`${this.baseUrl}/${programId}`);
  }
}
