// import { Injectable } from '@angular/core';
// import {
//   HttpEvent,
//   HttpHandler,
//   HttpInterceptor,
//   HttpRequest,
// } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable()
// export class AuthInterceptor implements HttpInterceptor {
//   intercept(
//     req: HttpRequest<any>,
//     next: HttpHandler
//   ): Observable<HttpEvent<any>> {
//     const token = localStorage.getItem('jwtToken');

//     if (token) {
//       // Clone request and add Authorization header
//       const cloned = req.clone({
//         headers: req.headers.set('Authorization', `Bearer ${token}`),
//       });
//       return next.handle(cloned);
//     }

//     // If no token, pass request as is
//     return next.handle(req);
//   }
// }
import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    // URLs to exclude from adding the Authorization header
    const excludedUrls = ['/login', '/register'];

    // Check if request url contains any excluded path
    const shouldSkip = excludedUrls.some((url) => req.url.includes(url));

    if (shouldSkip) {
      // Pass request without adding Authorization header
      return next.handle(req);
    }

    const token = localStorage.getItem('jwtToken');
    console.log('Token: Interceptor', token);

    if (token) {
      const cloned = req.clone({
        headers: req.headers.set('Authorization', `Bearer ${token}`),
      });
      return next.handle(cloned);
    }

    return next.handle(req);
  }
}
