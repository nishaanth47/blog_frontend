
import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-blog',
  standalone: true,
  imports: [HttpClientModule, FormsModule, NgIf, NgFor],
  templateUrl: './create-blog.html',
  styleUrls: ['./create-blog.css'],
})
export class CreateBlog {
  blog = {
    title: '',
    description: '',
    imageUrl: ''
  };

  success = '';
  error = '';

  constructor(private http: HttpClient, private router: Router) {}

  submitBlog() {
    this.http.post('http://localhost:8080/blogs', this.blog).subscribe({
      next: () => {
        this.success = 'Blog created successfully!';
        this.error = '';
        this.blog = { title: '', description: '', imageUrl: '' };

        setTimeout(() => {
          this.router.navigate(['/allblogs']);
        }, 1000);
      },
      error: (err) => {
        this.error = 'Failed to create blog: ' + (err.error?.message || err.message);
        this.success = '';
      }
    });
  }

  goToAllBlogs() {
    this.router.navigate(['/allblogs']);
  }
}
