import { Component, OnInit,ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule, NgIf } from '@angular/common';

interface User {
  id: number;
  username: string;
}

interface Blog {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  createdAt: string;
  user?: User;
}

@Component({
  selector: 'app-blog-details',
  standalone: true,
  imports: [CommonModule, HttpClientModule, NgIf],
  templateUrl: './blog-details.html',
  styleUrl: './blog-details.css'
})
export class BlogDetailsComponent implements OnInit {
  blog: Blog | null = null;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {

    const blogId = this.route.snapshot.paramMap.get('id');
    if (blogId) {
      this.fetchBlogDetails(blogId);
    } else {
      this.error = 'Blog ID not found in the URL.';
      this.loading = false;
    }
  }

  fetchBlogDetails(id: string) {
    this.http.get<Blog>(`http://localhost:8080/blogs/${id}`).subscribe({
      next: (data) => {
        
        this.blog = data;
        this.loading = false;
        console.log('Blog details fetched successfully:', this.blog);
        this.cdr.detectChanges();
        
      },
      error: (err) => {
        console.error('Error fetching blog details:', err);
        this.error = 'Failed to load blog details. It might not exist.';
        this.loading = false;
      },
    });
  }

 
  goBack() {
    this.router.navigate(['/allblogs']);
  }
}