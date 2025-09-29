import { Injectable } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(public jwtHelper: JwtHelperService) { }

  getAccessToken(): string | null {
    if (typeof window.localStorage !== 'undefined') {
      const token = window.localStorage.getItem('authToken');
      return token;
    } else return null;
  }

  logOut() {
    window.localStorage.removeItem('authToken');
    window.localStorage.removeItem('user');
  }

  getLoggedUser(): User | null {
    const userString = localStorage.getItem('user');
    try {
      return userString ? JSON.parse(userString) : null;
    } catch (error) {
      console.error('Error parsing user data from localStorage:', error);
      return null;
    }
  }
}
