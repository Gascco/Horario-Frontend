import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HorarioService {
  private baseUrl = 'http://localhost:8080/api'; 
  private apiUrl = 'http://localhost:8080/api/horarios';

  constructor(private http: HttpClient) {}

  solicitarGeneracion(idSeccion: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/generador/iniciar/${idSeccion}`, {});
  }

  guardarHorarioDefinitivo(propuesta: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/horarios/guardar_propuesta`, propuesta);
  }

  obtenerHorarios(): Observable<any[]> {
    return this.http.get<any[]>(`http://localhost:8080/api/horarios`);
  }

  darDeBaja(idHorario: number) {
    return this.http.put(`${this.apiUrl}/${idHorario}/baja`, {});
  }

  intercambiarSesiones(idHorario: number, idSesion1: number, idSesion2: number) {
    return this.http.post(`${this.apiUrl}/${idHorario}/intercambiar`, { idSesion1, idSesion2 });
  }
}