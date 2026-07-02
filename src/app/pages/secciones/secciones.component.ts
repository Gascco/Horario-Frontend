import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-secciones',
  templateUrl: './secciones.component.html'
})
export class SeccionesComponent implements OnInit {
  secciones: any[] = [];
  filtroGrado: string = '';
  filtroLetra: string = '';
  orden: 'az' | 'za' = 'az';

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.cargarSecciones();
  }

  cargarSecciones() {
    this.http.get<any[]>('http://localhost:8080/api/secciones').subscribe({
      next: (data) => this.secciones = data,
      error: (err) => console.error('Error al cargar secciones', err)
    });
  }

  get gradosUnicos() {
    return [...new Set(this.secciones.map(s => s.grado).filter(g => g))];
  }

  get seccionesFiltradas() {
    if (!this.secciones) return [];

    let filtrados = this.secciones.filter(s => 
      (this.filtroGrado === '' || s.grado === this.filtroGrado) &&
      (this.filtroLetra === '' || s.letra.toUpperCase() === this.filtroLetra)
    );

    filtrados.sort((a, b) => this.orden === 'az' 
      ? a.grado.localeCompare(b.grado)
      : b.grado.localeCompare(a.grado)
    );

    return filtrados;
  }

  toggleOrden() {
    this.orden = this.orden === 'az' ? 'za' : 'az';
  }
}