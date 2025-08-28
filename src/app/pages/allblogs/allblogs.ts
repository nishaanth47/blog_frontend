
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { NgIf, NgFor, CommonModule } from '@angular/common'; 
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { JwtHelperService } from '@auth0/angular-jwt';
import { HttpHeaders } from '@angular/common/http';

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

interface BlogPage {
  content: Blog[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
}

@Component({
  selector: 'app-allblogs',
  standalone: true,
  imports: [HttpClientModule, FormsModule, NgIf, NgFor, CommonModule],
  templateUrl: './allblogs.html',
  styleUrl: './allblogs.css'
})
export class AllBlogs implements OnInit {
  blogs: Blog[] = [];
  loading = true;
  error = '';
  searchUsername = ''; 
  showProfilePopup: boolean = false;
  profileData: any = {
    username: '',
    email: '',
    password: ''
  };
  updateError: string | null = null;
  updateSuccess: string | null = null;
  
  currentPage = 0;
  pageSize = 6;
  totalPages = 0;
  sortOrder: string = 'createdAt,desc';

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef, private router: Router, private jwtHelper: JwtHelperService) {}

  ngOnInit() {
    this.fetchAllBlogs();
  }

  fetchAllBlogs() {
    this.loading = true;
    this.error = '';
    const params = { page: this.currentPage, size: this.pageSize,sort: this.sortOrder };
    this.http.get<BlogPage>('http://localhost:8080/blogs', { params }).subscribe({
      next: (data) => {
        this.blogs = data.content;
        this.totalPages = data.totalPages;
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

  onSortChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    this.sortOrder = target.value;
    this.currentPage = 0; 
    this.fetchAllBlogs();
  }
  goToPage(page: number) {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.fetchAllBlogs();
    }
  }

  
  getPages(): number[] {
    return Array(this.totalPages).fill(0).map((x, i) => i);
  }

  searchByUsername() {
    if (!this.searchUsername.trim()) {
      this.fetchAllBlogs();
      return;
    }
    this.loading = true;
    this.error = '';
    this.http.get<Blog[]>(`http://localhost:8080/blogs/userblogs/${this.searchUsername}`).subscribe({
      next: (data) => {
        this.blogs = data;
        this.loading = false;
        if (this.blogs.length === 0) {
          this.error = 'No username found';
        }
        this.cdr.detectChanges();
      },
      error: (err) => {
        if (err.status === 401 || err.status === 404) {
          this.error = 'No username found';
        } else {
          this.error = 'Failed to load blogs: ' + (err.error?.message || err.message);
        }
        this.blogs = [];
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  goToMyBlogs() {
    this.router.navigate(['/myblogs']);
  }
  goToCreateBlog() {
    this.router.navigate(['/create-blog']);
  }
  Logout() {
    this.router.navigate(['/register']);
  }
  openProfilePopup(): void {
    const token = localStorage.getItem('jwtToken');
    if (token) {
      const decodedToken = this.jwtHelper.decodeToken(token);
      const username = decodedToken.sub; 

      if (username) {
        this.fetchUserData(username);
        console.log(username);
      } else {
        this.updateError = 'Username not found in token.';
      }
    } else {
      this.updateError = 'User not authenticated.';
    }
    this.showProfilePopup = true;
  }

  closeProfilePopup(): void {
    this.showProfilePopup = false;
    this.updateError = null;
    this.updateSuccess = null;
  }

  fetchUserData(username: string): void {
    const token = localStorage.getItem('jwtToken');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.get(`http://localhost:8080/user/${username}`, { headers })
      .subscribe({
        next: (data: any) => {
          this.profileData = {
            username: data.username,
            email: data.email,
            password: '' 
          };
          this.updateError = null;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error fetching user data:', err);
          this.updateError = 'Could not fetch user data. Please try again.';
        }
      });
  }

  updateUserProfile(): void {
    const token = localStorage.getItem('jwtToken');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    const updatePayload = {
      username: this.profileData.username,
      email: this.profileData.email,
      password: this.profileData.password || null 
    };

    this.http.put('http://localhost:8080/profile', updatePayload, { headers })
      .subscribe({
        next: (response) => {
          this.updateSuccess = 'Profile updated successfully!';
          this.updateError = null;
        },
        error: (err) => {
          console.error('Error updating profile:', err);
          this.updateError = 'Failed to update profile. Please try again.';
          this.updateSuccess = null;
        }
      });
  }

  goToBlogDetails(blogId: number) {
    this.router.navigate(['/blogs', blogId]);
  }
}