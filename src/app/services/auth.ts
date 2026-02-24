import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'https://auth-backend-92sc.onrender.com/api';

  constructor(private http: HttpClient) {}

  login(user: any) {
    return this.http.post(`${this.baseUrl}/login`, user);
  }

  register(user: any) {
    return this.http.post(`${this.baseUrl}/register`, user);
  }
}