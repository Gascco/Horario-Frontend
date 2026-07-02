import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-docentes',
  templateUrl: './docentes.component.html'
})
export class DocentesComponent implements OnInit {
  docentes: any[] = [];
  filtroTexto: string = '';
  filtroEspecialidad: string = '';
  filtroJornada: string = '';
  orden: 'az' | 'za' = 'az';

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.cargarDocentes();
  }

  cargarDocentes() {
    this.http.get<any[]>('http://localhost:8080/api/docentes').subscribe({
      next: (data) => this.docentes = data,
      error: (err) => console.error('Error al cargar docentes', err)
    });
  }

  get especialidadesUnicas() {
    return [...new Set(this.docentes.map(d => d.especialidad).filter(e => e))];
  }

  get jornadasUnicas() {
    return [...new Set(this.docentes.map(d => d.tipoJornada).filter(j => j))];
  }

  get docentesFiltrados() {
    if (!this.docentes) return [];
    
    let filtrados = this.docentes.filter(d => 
      (d.nombreCompleto && d.nombreCompleto.toLowerCase().includes(this.filtroTexto.toLowerCase())) &&
      (this.filtroEspecialidad === '' || d.especialidad === this.filtroEspecialidad) &&
      (this.filtroJornada === '' || d.tipoJornada === this.filtroJornada)
    );

    filtrados.sort((a, b) => this.orden === 'az' 
      ? a.nombreCompleto.localeCompare(b.nombreCompleto)
      : b.nombreCompleto.localeCompare(a.nombreCompleto)
    );

    return filtrados;
  }

  toggleOrden() {
    this.orden = this.orden === 'az' ? 'za' : 'az';
  }
}