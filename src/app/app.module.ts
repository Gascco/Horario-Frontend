import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common'; 
import { ReactiveFormsModule, FormsModule } from '@angular/forms'; 
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { PanelAdminComponent } from './pages/panel-admin/panel-admin.component';
import { GenerarHorarioComponent } from './pages/generar-horario/generar-horario.component';
import { AuthInterceptor } from './auth.interceptor';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { HeaderComponent } from './components/header/header.component';
import { HorariosComponent } from './pages/horarios/horarios.component';
import { DocentesComponent } from './pages/docentes/docentes.component';
import { CursosComponent } from './pages/cursos/cursos.component';
import { SeccionesComponent } from './pages/secciones/secciones.component'; 

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    PanelAdminComponent,
    GenerarHorarioComponent,
    SidebarComponent,
    HeaderComponent,
    HorariosComponent,
    DocentesComponent,
    CursosComponent,
    SeccionesComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,      
    AppRoutingModule,
    ReactiveFormsModule, 
    HttpClientModule,
    FormsModule          
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }