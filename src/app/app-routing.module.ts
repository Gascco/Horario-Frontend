import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { PanelAdminComponent } from './pages/panel-admin/panel-admin.component';
import { GenerarHorarioComponent } from './pages/generar-horario/generar-horario.component'; 
import { HorariosComponent } from './pages/horarios/horarios.component'; 

import { DocentesComponent } from './pages/docentes/docentes.component';
import { CursosComponent } from './pages/cursos/cursos.component';
import { SeccionesComponent } from './pages/secciones/secciones.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'panel-admin', component: PanelAdminComponent },
  { path: 'horarios', component: HorariosComponent },
  { path: 'generar-horario', component: GenerarHorarioComponent }, 
  
  { path: 'docentes', component: DocentesComponent },
  { path: 'cursos', component: CursosComponent },
  { path: 'secciones', component: SeccionesComponent },
  
  { path: '**', redirectTo: 'login' } 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }