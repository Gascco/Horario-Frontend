import { Component, OnInit } from '@angular/core';
import { HorarioService } from '../../services/horario.service';
import { HttpClient } from '@angular/common/http'; 
import Swal from 'sweetalert2';

const Toast = Swal.mixin({ toast: true, position: 'bottom-end', showConfirmButton: false, timer: 3000 });

@Component({
  selector: 'app-horarios',
  templateUrl: './horarios.component.html',
  styleUrls: ['./horarios.component.css']
})
export class HorariosComponent implements OnInit {
  horariosList: any[] = [];
  horarioSeleccionado: any = null;
  sesionesClase: any[] = []; 

  dias: string[] = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
  bloques: any[] = [
    { id: 1, inicio: "07:25", fin: "08:10", tipo: 'clase' },
    { id: 2, inicio: "08:10", fin: "08:55", tipo: 'clase' },
    { id: null, inicio: "10:25", fin: "10:45", tipo: 'receso', nombre: 'Receso' },
    { id: 3, inicio: "10:45", fin: "11:30", tipo: 'clase' },
    { id: 4, inicio: "11:30", fin: "12:15", tipo: 'clase' },
    { id: 5, inicio: "12:15", fin: "13:00",tipo: 'clase' },
    { id: 6, inicio: "13:00", fin: "13:45", tipo: 'clase' },
    { id: null, inicio: "13:45", fin: "14:20", tipo: 'receso',nombre: 'Almuerzo' },
    { id: 7, inicio: "14:20", fin: "15:05", tipo: 'clase' },
    { id: null, inicio: "15:05", fin: "", tipo: 'receso', nombre: 'Salida' },
  ];

  constructor(
    private horarioService: HorarioService,
    private http: HttpClient 
  ) {}

  ngOnInit(): void {
    this.cargarHorarios();
  }
  
  
  cargarHorarios() {
    this.horarioService.obtenerHorarios().subscribe({
      next: (data) => this.horariosList = data,
      error: () => Toast.fire({ icon: 'error', title: 'Error al cargar horarios' })
    });
  }

  verDetalle(horario: any) {
    this.horarioSeleccionado = horario;
    
    this.http.get<any[]>(`http://localhost:8080/api/horarios/${horario.idHorario}/sesiones`)
      .subscribe({
        next: (data) => {
          this.sesionesClase = data;
        },
        error: (err) => {
          Toast.fire({ icon: 'error', title: 'No se pudieron cargar las sesiones' });
          console.error(err);
        }
      });
  }

  obtenerClase(dia: string, idBloque: number) {
    if (!this.sesionesClase) return null;
    
    
    const clase = this.sesionesClase.find(c => 
      c.diaSemana?.trim().toLowerCase() === dia.trim().toLowerCase() && 
      c.bloqueHorario?.idBloque === idBloque
    );
    
    return clase;
  }

  darDeBaja() {
    Swal.fire({
      title: '¿Dar de baja este horario?',
      text: "El horario pasará a estado inactivo.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, dar de baja'
    }).then((result) => {
      if (result.isConfirmed) {
        Toast.fire({ icon: 'success', title: 'Horario dado de baja' });
        this.horarioSeleccionado = null;
      }
    });
  }

  modificar() {
    Toast.fire({ icon: 'info', title: 'Función de modificación en desarrollo...' });
  }
}