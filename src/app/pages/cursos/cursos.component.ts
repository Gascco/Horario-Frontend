import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-cursos',
  templateUrl: './cursos.component.html'
})
export class CursosComponent implements OnInit {
  cursos: any[] = [];
  filtroTexto: string = '';
  filtroGrado: string = '';
  orden: 'az' | 'za' = 'az';

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.cargarCursos();
  }

  cargarCursos() {
    this.http.get<any[]>('http://localhost:8080/api/cursos').subscribe({
      next: (data) => this.cursos = data,
      error: (err) => console.error('Error al cargar cursos', err)
    });
  }

  get gradosUnicos() {
    return [...new Set(this.cursos.map(c => c.gradoCorrespondiente).filter(g => g))];
  }

  get cursosFiltrados() {
    if (!this.cursos) return [];

    let filtrados = this.cursos.filter(c => 
      (c.nombreCurso && c.nombreCurso.toLowerCase().includes(this.filtroTexto.toLowerCase())) &&
      (this.filtroGrado === '' || c.gradoCorrespondiente === this.filtroGrado)
    );

    filtrados.sort((a, b) => this.orden === 'az' 
      ? a.nombreCurso.localeCompare(b.nombreCurso)
      : b.nombreCurso.localeCompare(a.nombreCurso)
    );

    return filtrados;
  }

  toggleOrden() {
    this.orden = this.orden === 'az' ? 'za' : 'az';
  }
}