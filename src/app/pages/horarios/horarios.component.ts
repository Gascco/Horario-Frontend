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

  // VARIABLES PARA EL MODAL DE EDICIÓN
  modoEdicion: boolean = false;
  claseSeleccionadaParaCanje: any = null;

  constructor(private horarioService: HorarioService, private http: HttpClient) {}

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
    this.cerrarModalModificar(); 
    
    this.http.get<any[]>(`http://localhost:8080/api/horarios/${horario.idHorario}/sesiones`)
      .subscribe({
        next: (data) => this.sesionesClase = data,
        error: (err) => {
          Toast.fire({ icon: 'error', title: 'No se pudieron cargar las sesiones' });
          console.error(err);
        }
      });
  }

  obtenerClase(dia: string, idBloque: number) {
    if (!this.sesionesClase || this.sesionesClase.length === 0) return null;
    return this.sesionesClase.find(c => 
      c.diaSemana?.trim().toLowerCase() === dia.trim().toLowerCase() && 
      c.bloqueHorario?.idBloque === idBloque 
    );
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
        this.horarioService.darDeBaja(this.horarioSeleccionado.idHorario).subscribe({
          next: () => {
            Toast.fire({ icon: 'success', title: 'Horario dado de baja' });
            this.cargarHorarios(); 
            this.horarioSeleccionado = null; 
          },
          error: (err) => Toast.fire({ icon: 'error', title: 'Error al dar de baja' })
        });
      }
    });
  }


  abrirModalModificar() {
    this.modoEdicion = true;
    this.claseSeleccionadaParaCanje = null;
  }

  cerrarModalModificar() {
    this.modoEdicion = false;
    this.claseSeleccionadaParaCanje = null;
  }

  seleccionarParaCanje(clase: any) {
    if (!this.modoEdicion || !clase) return;

    if (!this.claseSeleccionadaParaCanje) {
      this.claseSeleccionadaParaCanje = clase;
      Toast.fire({ icon: 'info', title: 'Clase seleccionada. Elige el destino.' });
    } else {
      if (this.claseSeleccionadaParaCanje.idSesion === clase.idSesion) {
        this.claseSeleccionadaParaCanje = null; 
        return;
      }

      Swal.fire({
        title: '¿Intercambiar clases?',
        html: `Cambiarás <b>${this.claseSeleccionadaParaCanje.cargaAcademica.curso.nombreCurso}</b> 
               con <b>${clase.cargaAcademica.curso.nombreCurso}</b>.`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Sí, intercambiar'
      }).then((result) => {
        if (result.isConfirmed) {
          this.horarioService.intercambiarSesiones(
            this.horarioSeleccionado.idHorario, 
            this.claseSeleccionadaParaCanje.idSesion, 
            clase.idSesion
          ).subscribe({
            next: (res: any) => {
              Toast.fire({ icon: 'success', title: 'Clases intercambiadas' });
              this.verDetalle(this.horarioSeleccionado); 
              this.modoEdicion = true; 
            },
            error: (err) => {
              Swal.fire('Cruce detectado', err.error?.error || 'El profesor ya dicta clases en ese horario.', 'error');
              this.claseSeleccionadaParaCanje = null;
            }
          });
        } else {
          this.claseSeleccionadaParaCanje = null;
        }
      });
    }
  }
}