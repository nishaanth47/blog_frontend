import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { NgIf, NgFor } from '@angular/common';
import { Router } from '@angular/router';

interface Blog {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  createdAt: string;
  
}

@Component({
  selector: 'app-myblogs',
  standalone: true,
  imports: [HttpClientModule, NgIf, NgFor],
  templateUrl: './myblogs.html',
  styleUrls: ['./myblogs.css'],
})
export class MyBlogs implements OnInit {
  blogs: Blog[] = [];
  loading = true;
  error = '';

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef,private router: Router) {}

  ngOnInit() {
     this.fetchBlogs();
   
  }
   editBlog(blog: Blog) {
    
    this.router.navigate(['/edit-blog', blog.id]);
  }
   deleteBlog(id: number) {
  if (confirm('Are you sure you want to delete this blog?')) {
    this.http.delete(`http://localhost:8080/blogs/${id}`).subscribe({
      next: () => {
        console.log(id, 'deleted successfully');
       
        this.router.navigate(['/allblogs']); 
      },
      error: (err) => {
        this.error = 'Failed to delete blog: ' + (err.error?.message || err.message);
        this.fetchBlogs(); 
      }
    });
  }
}
fetchBlogs() {
  this.loading = true;
  this.http.get<Blog[]>('http://localhost:8080/blogs/myblogs').subscribe({
    next: (data) => {
      this.blogs = data;
      this.loading = false;
      this.cdr.detectChanges();
    },
    error: (err) => {
      this.error = 'Failed to load blogs: ' + (err.error?.message || err.message);
      this.loading = false;
      this.cdr.detectChanges();
    }
  });
}
 goToAllBlogs() {
    this.router.navigate(['/allblogs']);
  }
 goToBlogDetails(blogId: number) {
    this.router.navigate(['/blogs', blogId]);
  }
}