import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Attribute, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../models/category';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private baseUrl = 'http://localhost:8080/categories';
  private subscriptionUrl = 'http://localhost:8080/subscriptions/subscribe';

  constructor(private httpClient: HttpClient, private authService: AuthService) {}

  public getCategories(): Observable<Category[]> {
    return this.httpClient.get<Category[]>(this.baseUrl);
  }

  public subscribeToCategories(userId: number, categoryIds: number[]): Observable<any> {
    var header = {
      headers: new HttpHeaders().set(
        'Authorization',
        `Bearer ${this.authService.getAccessToken()}`
      ),
      responseType: 'text' as 'json' 
    };
    console.log('USER ID:', userId);
    const url = `${this.subscriptionUrl}?userId=${userId}`;
    return this.httpClient.post(url, categoryIds, header);
  }

  getSelectedCategoriesByUser(userId: number) {
    var header = {
      headers: new HttpHeaders().set(
        'Authorization',
        `Bearer ${this.authService.getAccessToken()}`
      ),
      responseType: 'text' as 'json' 
    };
    return this.httpClient.get<number[]>(`${this.baseUrl}/selected/${userId}`, header);
  }

  getCategoryIdByName(categoryName: string): Observable<number> {
    var header = {
      headers: new HttpHeaders().set(
        'Authorization',
        `Bearer ${this.authService.getAccessToken()}`
      ),
      responseType: 'text' as 'json' 
    };
    return this.httpClient.get<number>(`${this.baseUrl}/get-id-by-name/${categoryName}`, header);
  }
  
  
 
}
