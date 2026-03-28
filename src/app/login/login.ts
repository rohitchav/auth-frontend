import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  user = {
    email: '',
    password: ''
  };

  constructor(private auth: AuthService, private router: Router) {}

  login() {

    this.auth.login(this.user).subscribe({
      next: (response: any) => {
          
        Swal.fire({
          icon: 'success',
          title: 'Login Successful',
          text: response.message || 'Welcome!',
          confirmButtonColor: '#3085d6'
        }).then(() => {

          localStorage.setItem("token", response.token);
          localStorage.setItem("username", response.username);
          localStorage.setItem("userId", response.userId);
           
          console.log(response.userId)
          this.router.navigate(['/dashboard']);

        });

      },

      error: (error) => {

        Swal.fire({
          icon: 'error',
          title: 'Login Failed',
          text: error.error?.message || 'Invalid Email or Password',
          confirmButtonColor: '#d33'
        });

      }

    });
  }
}