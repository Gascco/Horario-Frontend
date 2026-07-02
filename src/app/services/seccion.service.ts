import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SeccionService {
  private baseUrl = 'http://localhost:8080/api/secciones'; 
  constructor(private http: HttpClient) {}

  obtenerSecciones(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }
}