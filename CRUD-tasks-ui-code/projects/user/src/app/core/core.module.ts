import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoaderInterceptor } from './interceptoers/loader.interceptor';
import { AuthInterceptor } from './interceptoers/auth.interceptor';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { ErrorInterceptor } from './interceptoers/error.interceptor';



@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ],
  providers: [

    {
      useClass: LoaderInterceptor,
      provide: HTTP_INTERCEPTORS,
      multi: true
    },
    {
    useClass: ErrorInterceptor,
    provide: HTTP_INTERCEPTORS,
    multi: true
  },
  {
    useClass: AuthInterceptor,
    provide: HTTP_INTERCEPTORS,
    multi: true
  }


  ]
})
export class CoreModule { }
