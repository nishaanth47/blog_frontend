import { Routes } from '@angular/router';
import { Register } from './authenticate/register/register';
import { Login } from './authenticate/login/login';
import { MyBlogs } from './pages/myblogs/myblogs';
import { CreateBlog } from './pages/create-blog/create-blog';
import { AllBlogs } from './pages/allblogs/allblogs';
import { EditBlog } from './pages/edit-blog/edit-blog';
import { AdminPage } from './admin/admin-page/admin-page';
import { ViewUserBlogs } from './admin/viewuserblogs/viewuserblogs';
import { BlogDetailsComponent } from './pages/blog-details/blog-details';

export const routes: Routes = [
  { path: '', component: Register },
  { path: 'register', component: Register },
  { path: 'login', component: Login },
  { path: 'myblogs', component: MyBlogs },
  { path: 'create-blog', component: CreateBlog },
  { path: 'allblogs', component: AllBlogs },
  { path: 'edit-blog/:id', component: EditBlog },
  { path: 'admin', component: AdminPage},
  { path: 'user-blogs/:username', component: ViewUserBlogs },
   { path: 'blogs/:id', component: BlogDetailsComponent },
];
