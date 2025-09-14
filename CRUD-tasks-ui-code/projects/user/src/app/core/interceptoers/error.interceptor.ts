import { Injectable, Injector, inject } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { catchError, Observable } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

  constructor(
    private router: Router,
    private inject:Injector
  ) { }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let toaster = this.inject.get(ToastrService)
        toaster.error(error.error.Message);
        if (error.error.message == "jwt expired"|| error.error.message == "must provided" ) {
          this.router.navigate(['/auth/login']);
          localStorage.removeItem('token');
        }
        throw error;
      })
    );
  }
}
