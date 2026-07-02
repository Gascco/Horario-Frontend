import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service'; 
import Swal from 'sweetalert2'; 

const Toast = Swal.mixin({
  toast: true,
  position: 'bottom-end',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.addEventListener('mouseenter', Swal.stopTimer)
    toast.addEventListener('mouseleave', Swal.resumeTimer)
  }
});

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'] 
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  showPassword = false;
  
  isLoading = false; 
  isFadingOut = false; 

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
    if (this.loginForm.invalid) {
      Toast.fire({
        icon: 'warning',
        title: 'Por favor, completa correctamente los campos.'
      });
      return;
    }

    if (this.loginForm.valid) {
      this.authService.iniciarSesion(this.loginForm.value).subscribe({
        next: (respuesta: any) => {
          const tokenRecibido = respuesta.jwt || respuesta.token;

          if (tokenRecibido) {
            localStorage.setItem('token', tokenRecibido);
            
            if(this.authService.guardarToken) {
               this.authService.guardarToken(tokenRecibido);
            }

            this.isLoading = true;
            this.isFadingOut = false;
            
            setTimeout(() => {
              this.isFadingOut = true; 
            }, 2000); 

            setTimeout(() => {
              this.router.navigate(['/panel-admin']);
            }, 2500); 

          } else {
            Toast.fire({
              icon: 'error',
              title: 'Hubo un problema procesando la sesión.'
            });
          }
        },
        error: (err) => {
          Toast.fire({
            icon: 'error',
            title: 'Correo o contraseña incorrectos.'
          });
        }
      });
    }
  }
}