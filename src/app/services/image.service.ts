import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ImageService {
  private IMGUR_API_URL = 'https://api.imgur.com/3/image';
  private CLIENT_ID = 'bbae7916b67b589'; 

  constructor(private http: HttpClient) {}

  uploadImage(image: File): Observable<any> {
    const formData = new FormData();
    formData.append('image', image);

    const headers = new HttpHeaders({
      Authorization: `Client-ID ${this.CLIENT_ID}`,
      Accept: 'application/json', 
    });

    return this.http.post(this.IMGUR_API_URL, formData, { headers }).pipe(
      catchError((error) => {
        console.error('Greška pri uploadovanju slike:', error);
        return throwError(() => new Error('Upload nije uspeo.'));
      })
    );
  }
}
