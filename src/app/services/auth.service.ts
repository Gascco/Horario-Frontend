import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) {}

  iniciarSesion(credenciales: any): Observable<any> {
  console.log("Enviando petición a:", this.apiUrl + '/login');
  return this.http.post(`${this.apiUrl}/login`, credenciales);
}

  guardarToken(token: string): void {
    localStorage.setItem('jwt_token', token);
  }

  obtenerToken(): string | null {
    return localStorage.getItem('jwt_token');
  }

  cerrarSesion(): void {
    localStorage.removeItem('jwt_token');
  }
}