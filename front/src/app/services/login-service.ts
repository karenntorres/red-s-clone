// src/app/services/login-service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Credentials } from '../interfaces/credentials';
import jwt_decode from 'jwt-decode';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private apiUrl = `${environment.apiUrl}/loginUser`; // 

  httpClient = inject(HttpClient);

  login(credentials: Credentials) {
    return this.httpClient.post(this.apiUrl, credentials);
  }

  decodeToken(token: string): any {
    return jwt_decode(token);
  }
}