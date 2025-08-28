import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { NgIf } from '@angular/common';
import { Router, RouterLink } from '@angular/router'; 

interface RegisterDTO {
  username: string;
  email: string;
  password: string;
  role?: string;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, HttpClientModule, NgIf,RouterLink],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class Register {
  registerForm;

  constructor(private fb: FormBuilder, private http: HttpClient,private router: Router) {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)
        ]],
      role: ['USER'],
    });
  }

  onSubmit() {
    if (this.registerForm.valid) {
      const rawValue = this.registerForm.value;
      const formValue: RegisterDTO = {
        username: rawValue.username ?? '',
        email: rawValue.email ?? '',
        password: rawValue.password ?? '',
        role: rawValue.role ?? 'USER',
      };

      this.http.post('http://localhost:8080/register', formValue).subscribe({
        next: () => {
          alert('Registration successful!');
          this.registerForm.reset({ role: 'USER' });
           this.router.navigate(['/login']);

        },
        error: (error) => {
          alert(
            'Registration failed: ' + (error.error?.message || 'Unknown error')
          );
        },
      });
    } else {
      alert('Please fill out the form correctly.');
    }
  }
  onSignIn() {
    this.router.navigate(['/login']);
  }
}
