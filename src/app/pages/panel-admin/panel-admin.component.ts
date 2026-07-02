import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HorarioService } from '../../services/horario.service';

@Component({
  selector: 'app-panel-admin',
  templateUrl: './panel-admin.component.html',
  styleUrls: ['./panel-admin.component.css']
})
export class PanelAdminComponent implements OnInit {
  hayHorarioGenerado: boolean = false;
  cargando: boolean = true;
  
  listaHorarios: any[] = []; 

  constructor(
    private router: Router, 
    private horarioService: HorarioService
  ) {}

  ngOnInit(): void {
    this.obtenerListaHorarios();
    this.horarioService.obtenerHorarios().subscribe(data => {
      this.listaHorarios = data;
    });
  }

  obtenerListaHorarios() {
    this.horarioService.obtenerHorarios().subscribe({
      next: (horarios: any[]) => {
        this.listaHorarios = horarios;
        this.hayHorarioGenerado = horarios && horarios.length > 0;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al obtener el estado de los horarios', err);
        this.cargando = false;
      }
    });
  }

  irAGenerar() {
    this.router.navigate(['/generar-horario']);
  }
}