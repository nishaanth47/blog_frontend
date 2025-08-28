
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { NgIf, NgFor } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
interface BlogPage {
  content: any[];
  totalElements: number;
}
interface User {
  id: number;
  username: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [HttpClientModule, NgIf, NgFor, FormsModule],
  templateUrl: './admin-page.html',
  styleUrls: ['./admin-page.css'],
})
export class AdminPage implements OnInit {
  users: User[] = [];
  loading = true;
  error = '';
  success = '';
  searchUsername: string = '';
  totalUsers: number = 0;
   totalBlogs: number = 0; 
   filterRole: string = 'all';

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef, private router: Router) {}

  ngOnInit() {
    this.fetchUsers();
    this.fetchTotalBlogs();
  }
  getFilteredUsers(): User[] {
    if (this.filterRole === 'all') {
      return this.users;
    } else {
      return this.users.filter(user => user.role === this.filterRole);
    }
  }

  fetchUsers() {
    this.loading = true;
    this.error = '';
    this.success = '';
    this.http.get<User[]>('http://localhost:8080/admin/users').subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
        this.totalUsers = data.length;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = 'Failed to load users: ' + (err.error?.message || err.message);
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }


  searchUser() {
    if (this.searchUsername.trim()) {
      this.loading = true;
      this.error = '';
      this.success = '';
      this.users = []; 

      this.http.get<User>(`http://localhost:8080/user/${this.searchUsername}`).subscribe({
        next: (user) => {
          this.users = [user]; 
          this.loading = false;
          this.cdr.detectChanges();
        },
        error: (err) => {
          this.error = 'No user found with that username.';
          this.loading = false;
          this.cdr.detectChanges();
        },
      });
    } else {
      
      this.fetchUsers();
    }
  }

  deleteUser(id: number) {
    
    const confirmed = true; 
    if (confirmed) {
      this.http.delete(`http://localhost:8080/admin/user/${id}`, { responseType: 'text' }).subscribe({
        next: () => {
          this.success = 'User deleted successfully!';
          this.fetchUsers();
          this.cdr.detectChanges();
        },
        error: (err) => {
          this.error = 'Failed to delete user: ' + (err.error?.message || err.message);
          this.cdr.detectChanges();
        },
      });
    }
  }

  deleteUserBlogs(id: number) {
    
    const confirmed = true; 
    if (confirmed) {
      this.http.delete(`http://localhost:8080/admin/user/${id}/blogs`, { responseType: 'text' }).subscribe({
        next: () => {
          this.success = 'All blogs deleted for user!';
          this.error = '';
          this.cdr.detectChanges();
        },
        error: (err) => {
          this.error = 'Failed to delete blogs: ' + (err.error?.message || err.message);
          this.success = '';
          this.cdr.detectChanges();
        },
      });
    }
  }

  viewUserBlogs(username: string) {
    this.router.navigate(['/user-blogs', username]);
  }

  Logout() {
    this.router.navigate(['/register']);
  }
  fetchTotalBlogs() {
    
    const params = { page: 0, size: 1 };
    this.http.get<BlogPage>('http://localhost:8080/blogs', { params }).subscribe({
      next: (data) => {
        this.totalBlogs = data.totalElements; 
        console.log('Total blogs:', this.totalBlogs);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to fetch total blogs:', err);
        this.cdr.detectChanges();
      },
    });
  }
}