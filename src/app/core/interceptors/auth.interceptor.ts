import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';
import {AuthService} from "../services/auth.service";

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}


  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const headers: any = {};
    // if (this.authService.isLoggedIn()) {
    //   headers['Authorization'] = `Bearer ${this.authService.getToken()}`;
    // }
    //Object.assign(headers, this.authService.getCustomHeaders());
    console.log(`headers:${headers.toString()}`)
    const clonedRequest = request.clone({ setHeaders: headers });
    return next.handle(clonedRequest);


  }
}
