import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { NgIf, NgFor } from '@angular/common';

interface Blog {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  createdAt: string;
}

@Component({
  selector: 'app-user-blogs',
  standalone: true,
  imports: [HttpClientModule, NgIf, NgFor],
  templateUrl: './viewuserblogs.html',
  styleUrls: ['./viewuserblogs.css'],
})
export class ViewUserBlogs implements OnInit {
  blogs: Blog[] = [];
  loading = true;
  error = '';
  username = '';

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit() {
    this.username = this.route.snapshot.paramMap.get('username') || '';
    this.fetchBlogs();
  }

  fetchBlogs() {
    this.loading = true;
    this.http.get<Blog[]>(`http://localhost:8080/blogs/userblogs/${this.username}`).subscribe({
      next: (data) => {
        this.blogs = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = 'Failed to load blogs: ' + (err.error?.message || err.message);
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  adminDeleteBlog(id: number) {
  if (confirm('Are you sure you want to delete this blog?')) {
    this.http.delete(`http://localhost:8080/blogs/admin/${id}`).subscribe({
      next: () => {
        this.fetchBlogs(); 
      },
      error: (err) => {
        this.error = 'Failed to delete blog: ' + (err.error?.message || err.message);
        this.fetchBlogs(); 
      },
    });
  }
}
}