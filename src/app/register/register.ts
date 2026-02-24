import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {

  user = {
    name: '',
    email: '',
    password: ''
  };

  constructor(private auth: AuthService) {}

  register(form: any) {

    this.auth.register(this.user).subscribe({

      next: (response: any) => {

        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: response.message || 'Registered Successfully',
          confirmButtonColor: '#d66430'
        });

        form.reset();

      },

      error: (error) => {

        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: error.error?.message || 'Registration Failed',
          confirmButtonColor: '#d33'
        });

      }

    });
  }
}