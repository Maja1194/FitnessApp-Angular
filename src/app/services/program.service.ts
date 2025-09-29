import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap, catchError, throwError } from 'rxjs';
import { Program } from '../models/program';
import { ProgramRequest } from '../models/program-request';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ProgramService {

  private baseUrl = 'http://localhost:8080/programs';

  constructor(private httpClient: HttpClient, private authService: AuthService) { }

  getAllPrograms(): Observable<Program[]> {
    return this.httpClient.get<Program[]>(`${this.baseUrl}/all-programs`).pipe(
      tap(data => {
        console.log('Successfully retrieved data from the server:', data); 
      }),
      catchError(error => {
        console.error('An error occurred while fetching programs:', error);
        return throwError(() => new Error('Unable to retrieve programs. Please try again later.'));
      })
    );
}

getMyPrograms(): Observable<Program[]> {
  var header = {
    headers: new HttpHeaders().set(
      'Authorization',
      `Bearer ${this.authService.getAccessToken()}`
    ),
  };
  return this.httpClient.get<Program[]>(`${this.baseUrl}/my-programs`, header).pipe(
    tap(data => {
      console.log('Successfully retrieved data from the server:', data); 
    }),
    catchError(error => {
      console.error('An error occurred while fetching programs:', error);
      return throwError(() => new Error('Unable to retrieve programs. Please try again later.'));
    })
  );
}

getPurchasedPrograms(): Observable<Program[]> {
  var header = {
    headers: new HttpHeaders().set(
      'Authorization',
      `Bearer ${this.authService.getAccessToken()}`
    ),
  };
  return this.httpClient.get<Program[]>(`${this.baseUrl}/purchased-programs`, header).pipe(
    tap(data => {
      console.log('Successfully retrieved data from the server:', data); 
    }),
    catchError(error => {
      console.error('An error occurred while fetching programs:', error);
      return throwError(() => new Error('Unable to retrieve programs. Please try again later.'));
    })
  );
}

public createProgram(programRequest: ProgramRequest): Observable<number> {
  console.log('service called');
  var header = {
    headers: new HttpHeaders().set(
      'Authorization',
      `Bearer ${this.authService.getAccessToken()}`
    ),
  };

  return this.httpClient.post<number>(`${this.baseUrl}`, programRequest,  header);
}


}
