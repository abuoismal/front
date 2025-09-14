import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { createaccount, login } from '../constant/dto';
import { environment } from 'projects/user/src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor(private http: HttpClient) { }

  createuser(model: createaccount) {
    return this.http.post(environment.baseApi + '/auth/createAccount', model)
  }
  login(model: login) {
    return this.http.post(environment.baseApi + '/auth/login', model)
  }
}
