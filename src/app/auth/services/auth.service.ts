import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:5000/api/auth'; // رابط الباك إند

  constructor(private http: HttpClient) {}

  login(username: string, password: string, useMock: boolean = true): Observable<User> {
    if (useMock) {
      if (username === 'admin' && password === '1234') {
        return of({
          id: 1,
          username,
          email: 'admin@test.com',
          role: 'admin' as 'admin',
            token: 'mock-jwt-token-123'

        }).pipe(delay(500));
      } else if (username === 'user' && password === '1234') {
        return of({
          id: 2,
          username,
          email: 'user@test.com',
          role: 'customer' as 'customer',
         token: 'customer-token-123'

        }).pipe(delay(500));
      } else {
        return throwError(() => new Error('Invalid credentials')).pipe(delay(500));
      }
    } else {
      return this.http.post<User>(`${this.apiUrl}/login`, { username, password });
    }
  }

  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/logout`, {});
  }
}
