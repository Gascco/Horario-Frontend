import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service'; 
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  showPassword = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService 
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onLogin(): void {
    console.log('Botón presionado, intentando conectar a:', this.authService['apiUrl']); // <--- AÑADE ESTO
    if (this.loginForm.valid) {
      this.authService.iniciarSesion(this.loginForm.value).subscribe({
        next: (respuesta) => {
          this.authService.guardarToken(respuesta.jwt);
          this.router.navigate(['/panel-admin']);
        },
        error: (err) => {
          alert('Error de autenticación');
        }
      });
    }
  }
}