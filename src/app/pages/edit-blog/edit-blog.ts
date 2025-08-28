import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

interface Blog {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  createdAt: string;
}

@Component({
  selector: 'app-edit-blog',
  standalone: true,
  imports: [HttpClientModule, FormsModule,NgIf, NgFor],
  templateUrl: './edit-blog.html',
  styleUrls: ['./edit-blog.css'],
})
export class EditBlog implements OnInit {
  blog: Blog | null = null;
  error = '';
  success = '';
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router,private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.http.get<Blog>(`http://localhost:8080/blogs/${id}`).subscribe({
      next: (data) => {
        this.blog = data;
        this.loading = false;
        this.cdr.detectChanges();
        console.log('Blog loaded:', this.blog);
      },
      error: (err) => {
        this.error = 'Failed to load blog: ' + (err.error?.message || err.message);
        this.loading = false;
        this.cdr.detectChanges(); 
      }
    });
  }

  updateBlog() {
    if (!this.blog) return;
    this.http.put(`http://localhost:8080/blogs/${this.blog.id}`, this.blog).subscribe({
      next: () => {
        this.success = 'Blog updated successfully!';
        this.router.navigate(['/myblogs']);
      },
      error: (err) => this.error = 'Failed to update blog: ' + (err.error?.message || err.message)
    });
  }
}