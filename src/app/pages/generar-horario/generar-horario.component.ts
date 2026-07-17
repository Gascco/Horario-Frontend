import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HorarioService } from '../../services/horario.service';
import { SeccionService } from '../../services/seccion.service'; 
import Swal from 'sweetalert2';

const Toast = Swal.mixin({
  toast: true, position: 'bottom-end', showConfirmButton: false, timer: 3000, timerProgressBar: true
});

@Component({
  selector: 'app-generar-horario',
  templateUrl: './generar-horario.component.html',
  styleUrls: ['./generar-horario.component.css']
})
export class GenerarHorarioComponent implements OnInit {
  isGenerating: boolean = false;
  opcionesHorarios: any[] = [];
  opcionSeleccionada: any = null;

  mostrarModal: boolean = false;

  dias: string[] = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
  
  seccionesDisponibles: any[] = [];
  seccionSeleccionadaId: number | null = null;

  bloquesHorarios: any[] = [
    { id: 1, inicio: "07:25", fin: "08:10", tipo: 'clase' },
    { id: 2, inicio: "08:10", fin: "08:55", tipo: 'clase' },
    { id: 3, inicio: "08:55", fin: "09:40", tipo: 'clase' },
    { id: 4, inicio: "09:40", fin: "10:25", tipo: 'clase' },
    { id: null, inicio: "10:25", fin: "10:45", tipo: 'receso', nombre: 'Receso' },
    { id: 5, inicio: "10:45", fin: "11:30", tipo: 'clase' },
    { id: 6, inicio: "11:30", fin: "12:15", tipo: 'clase' },
    { id: 7, inicio: "12:15", fin: "13:00", tipo: 'clase' },
    { id: 8, inicio: "13:00", fin: "13:45", tipo: 'clase' },
    { id: null, inicio: "13:45", fin: "14:20", tipo: 'receso', nombre: 'Almuerzo' },
    { id: 9, inicio: "14:20", fin: "15:05", tipo: 'clase' }
  ];

  constructor(
    private horarioService: HorarioService, 
    private seccionService: SeccionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarSeccionesBD();
  }

  cargarSeccionesBD() {
    this.seccionService.obtenerSecciones().subscribe({
      next: (data: any[]) => {
        this.seccionesDisponibles = data;
      },
      error: (err) => {
        console.error('Error al cargar secciones', err);
        Toast.fire({ icon: 'error', title: 'No se pudieron cargar las secciones de la BD' });
      }
    });
  }

  abrirModal() {
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
  }

  generarHorarios() {
    if (!this.seccionSeleccionadaId) {
      Toast.fire({ icon: 'warning', title: 'Selecciona un Grado y Sección primero.' });
      return;
    }

    this.cerrarModal(); 
    this.isGenerating = true;
    this.opcionesHorarios = [];
    this.opcionSeleccionada = null;

    this.horarioService.solicitarGeneracion(this.seccionSeleccionadaId).subscribe({
      next: (res: any) => {
        this.isGenerating = false;
        if (res && res.propuestas) {
          this.opcionesHorarios = res.propuestas;
        } else if (Array.isArray(res)) {
          this.opcionesHorarios = res;
        } else if (res) {
          this.opcionesHorarios = [res];
        }
        Toast.fire({ icon: 'success', title: 'Propuestas generadas con éxito' });
      },
      error: (err) => {
        this.isGenerating = false;
        console.error('Error al generar:', err);
        
        if (err.error?.error_code === 'HORARIO_DUPLICADO') {
          Toast.fire({ icon: 'warning', title: 'Esta sección ya tiene un horario asignado.' });
        } else {
          Toast.fire({ icon: 'error', title: 'Error en el motor de generación.' });
        }
      }
    });
  }

  obtenerClase(matriz: any[], dia: string, idBloque: number) {
    if (!matriz) return null;
    return matriz.find(clase => clase.dia === dia && (clase.bloque === idBloque || clase.id_bloque === idBloque));
  }

  seleccionarOpcion(opcion: any) {
    this.opcionSeleccionada = opcion;
  }

  guardarHorario() {
  if (!this.opcionSeleccionada) return;

  const payload = {
    ...this.opcionSeleccionada,
    idSeccion: this.seccionSeleccionadaId 
  };

  this.horarioService.guardarHorarioDefinitivo(payload).subscribe({
    next: (res) => {
      Toast.fire({ icon: 'success', title: '¡Horario guardado con éxito!' });
      this.router.navigate(['/panel-admin']);
    },
    error: (err) => {
      console.error("Error del servidor:", err);
      Swal.fire('Error', err.error?.error || 'No se pudo guardar el horario.', 'error');
    }
  });
}
}