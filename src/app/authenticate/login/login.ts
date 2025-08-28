import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';
import {
  HttpClient,
  HttpClientModule,
  HttpHeaders,
} from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';

interface LoginDTO {
  username: string;
  password: string;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, HttpClientModule, RouterModule, NgIf],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  loginForm;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }


  onSubmit() {
  if (this.loginForm.valid) {
    const rawValue = this.loginForm.value;
    const loginData: LoginDTO = {
      username: rawValue.username ?? '',
      password: rawValue.password ?? '',
    };

    this.http
      .post<{ token: string }>('http://localhost:8080/login', loginData)
      .subscribe({
        next: (res) => {
          localStorage.setItem('jwtToken', res.token);
          
          const payload = JSON.parse(atob(res.token.split('.')[1]));
          const role = payload.role;
          console.log('Login successful! Token:', res.token, 'Role:', role);

          alert('Login successful! Redirecting...');
          if (role === 'ADMIN') {
            this.router.navigate(['/admin']);
          } else {
            this.router.navigate(['/allblogs']);
          }
        },
        error: (err) => {
          alert(
            'Login failed: ' + (err.error?.message || 'Invalid credentials')
          );
        },
      });
  } else {
    alert('Please fill in all fields.');
  }
}
onSignUp()
{
  this.router.navigate(['/register']);
}
}
